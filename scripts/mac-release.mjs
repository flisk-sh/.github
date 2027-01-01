// Releases a Mac app by itself after a merge that changed it (docs/adr/0023-a-mac-app-releases-itself.md).
//
//   node mac-release.mjs plan [version file]       with APP_PATHS: which version to build, or none
//   node mac-release.mjs publish                   makes the built zip the latest release (mac-release.yml)
//   node mac-release.mjs installer <install.sh>    writes the latest release's version and checksum into an installer
//
// The version file is a package.json, or a file with only the version in it. Its version is a floor: raise it by hand to
// choose a bigger one. Nothing is pushed to the repository, so its own GITHUB_TOKEN is enough.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve, sep } from "node:path";
import { bump, compareVersions, latestTag, parseVersion } from "./action-auto-release.mjs";

// The one workflow that signs our Mac releases. An installer takes no zip that it did not sign.
export const SIGNER = "flisk-sh/.github/.github/workflows/mac-release.yml";

// git and gh come from the runner's PATH, as every workflow step already assumes.
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], maxBuffer: 64 * 1024 * 1024 }); // NOSONAR
const VERSION_IN_JSON = /("version"\s*:\s*")(\d+\.\d+\.\d+)(")/;

function declared(file) {
  const text = readFileSync(file, "utf8");
  const version = parseVersion(file.endsWith(".json") ? (JSON.parse(text).version ?? "") : text.trim());
  if (!version) throw new Error(`${file} holds no version X.Y.Z`);
  return version;
}

export function stamp(file, version) {
  const text = readFileSync(file, "utf8");
  writeFileSync(file, file.endsWith(".json") ? text.replace(VERSION_IN_JSON, `$1${version}$3`) : `${version}\n`);
  if (declared(file).join(".") !== version) throw new Error(`could not write ${version} into ${file}`);
}

export function plan({ cwd = ".", versionFile = "package.json", paths }) {
  if (!paths?.length) throw new Error("name the paths that the app is built from");
  const own = declared(resolve(cwd, versionFile));
  const last = latestTag(run("git", ["tag", "--list", "v*"], cwd).split("\n"));
  if (!last) return { release: true, version: own.join("."), reason: "no release yet" };
  if (compareVersions(own, parseVersion(last)) > 0) return { release: true, version: own.join("."), previous: last, reason: `${basename(versionFile)} is ahead of ${last}` };
  const app = ["--", ...paths];
  // A change that was reverted leaves commits behind and no difference.
  if (!run("git", ["diff", "--name-only", last, "HEAD", ...app], cwd).trim()) return { release: false, reason: `the app is the same as in ${last}` };
  const commits = run("git", ["log", "--format=%s%x1f%b%x1e", `${last}..HEAD`, ...app], cwd).split("\x1e").map((e) => e.trim()).filter(Boolean).map((e) => e.split("\x1f"));
  const next = bump(parseVersion(last), commits.map((c) => c[0]), commits.map((c) => c[1] ?? ""));
  return { release: true, version: next.join("."), previous: last, reason: `the app changed since ${last}` };
}

const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");

/** A draft first: a release without its zip would break every download while the zip is uploaded. */
export function publish({ version, name, zip, commit, gh }) {
  if (!parseVersion(version)) throw new Error(`not a version: ${version}`);
  const tag = `v${version}`;
  const sum = sha256(zip);
  const found = JSON.parse(gh("release", "list", "--limit", "100", "--json", "tagName,isDraft")).filter((r) => r.tagName === tag);
  // A published version never changes. A second run of the same commit ends here.
  if (found.some((r) => !r.isDraft)) return { version, published: false, reason: `${tag} is already public` };
  // What an earlier run left behind.
  for (const _ of found) gh("release", "delete", tag, "--yes");
  const notes = `docs/releases/${version}.md`;
  // The disk image beside the zip (mac-release.yml makes it), for people who drag the app onto Applications.
  const dmg = zip.replace(/\.zip$/, ".dmg");
  gh("release", "create", tag, "--draft", "--target", commit, "--title", `${name} ${version}`, ...(existsSync(notes) ? ["--notes-file", notes] : ["--generate-notes"]), zip, ...(dmg !== zip && existsSync(dmg) ? [dmg] : []));
  const asset = JSON.parse(gh("release", "view", tag, "--json", "assets")).assets.find((a) => a.name === basename(zip));
  if (asset?.digest !== `sha256:${sum}`) throw new Error(`GitHub holds another ${basename(zip)} than the one that was built, so ${tag} stays a draft`);
  gh("release", "edit", tag, "--draft=false", "--latest");
  return { version, published: true, sha256: sum };
}

const LINES = { version: /^version=(\d+\.\d+\.\d+)$/gm, sha256: /^sha256=([0-9a-f]{64})$/gm };

/** Writes the latest release into the installer. A zip that our own workflow did not sign is refused, and nothing changes. */
export function installer({ file, asset, repo, gh }) {
  const text = readFileSync(file, "utf8");
  const has = {};
  for (const [key, line] of Object.entries(LINES)) {
    const all = [...text.matchAll(line)];
    if (all.length !== 1) throw new Error(`${file} needs exactly one line ${key}=..., found ${all.length}`);
    has[key] = all[0][1];
  }
  const latest = JSON.parse(gh("api", `repos/${repo}/releases/latest`));
  const version = parseVersion(latest.tag_name)?.join(".");
  if (!version) throw new Error(`the latest release is ${latest.tag_name}, not vX.Y.Z`);
  const zip = latest.assets.find((a) => a.name === asset);
  if (!zip) throw new Error(`${latest.tag_name} has no ${asset}`);
  if (has.version === version && zip.digest === `sha256:${has.sha256}`) return { version, sha256: has.sha256, changed: false };
  const dir = mkdtempSync(join(tmpdir(), "mac-installer-"));
  gh("release", "download", latest.tag_name, "--repo", repo, "--pattern", asset, "--dir", dir);
  const path = join(dir, asset);
  gh("attestation", "verify", path, "--repo", repo, "--signer-workflow", SIGNER, "--source-ref", "refs/heads/main");
  const sum = sha256(path);
  writeFileSync(file, text.replace(LINES.version, `version=${version}`).replace(LINES.sha256, `sha256=${sum}`));
  return { version, sha256: sum, changed: true };
}

/** A file of the checkout. The scripts write to it, so a path that leads out of the checkout is refused. */
export function inCheckout(file, root = process.cwd()) {
  const base = resolve(root) + sep;
  const path = resolve(base, file);
  if (!path.startsWith(base)) throw new Error(`${file} is not in the checkout`);
  return path;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [, , command, given] = process.argv;
  const file = inCheckout(given || "package.json");
  const env = process.env;
  const gh = (...args) => run("gh", args);
  let out;
  if (command === "plan") {
    out = plan({ versionFile: file, paths: (env.APP_PATHS ?? "").split(/\s+/).filter(Boolean) });
    // Only on the runner: the app is built with the version it is released as.
    if (out.release && env.GITHUB_OUTPUT) stamp(file, out.version);
  } else if (command === "publish") {
    out = publish({ version: env.VERSION, name: env.NAME, zip: env.ZIP, commit: env.GITHUB_SHA, gh });
  } else if (command === "installer" && given) {
    out = installer({ file, asset: env.ASSET, repo: env.GITHUB_REPOSITORY, gh });
  } else {
    console.error("usage: mac-release.mjs plan [version file] | publish | installer <install.sh>");
    process.exit(2);
  }
  console.log(JSON.stringify(out));
  const version = out.release === false ? "" : out.version;
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, `version=${version}\npublished=${out.published === true}\n`);
}
