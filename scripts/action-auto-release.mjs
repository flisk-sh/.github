// Releases a single-action repository (codeql-goose, codeql-lobster, codeql-rattle) when the code its users run changed.
//
// The repository keeps TOOL_VERSION = "X.Y.Z" in its one *_analyze.py at the root and its releases as vX.Y.Z tags.
// The next version is written only into the commit the tag points at, so nothing is pushed to the default branch and
// the repository's own GITHUB_TOKEN is enough. Run in that repository's checkout, with all tags:
//
//   node action-auto-release.mjs plan          prints {"release": false, ...} or {"release": true, "version": "X.Y.Z", ...}
//   node action-auto-release.mjs stamp X.Y.Z   writes X.Y.Z into TOOL_VERSION

import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VERSION_LINE = /^TOOL_VERSION = "(\d+\.\d+\.\d+)"$/m;

export function parseVersion(text) {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(text);
  return m ? m.slice(1, 4).map(Number) : null;
}

export function compareVersions(a, b) {
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

export function latestTag(tags) {
  let best = null;
  for (const tag of tags) {
    const v = tag.startsWith("v") ? parseVersion(tag) : null;
    if (v && (!best || compareVersions(v, best.v) > 0)) best = { tag, v };
  }
  return best ? best.tag : null;
}

// What people who use the action run, with the version line blanked, so a release's own stamp is not a change.
export function shippedChanged(before, after) {
  const names = new Set([...Object.keys(before), ...Object.keys(after)]);
  const blank = (s) => (s ?? "").replace(VERSION_LINE, 'TOOL_VERSION = ""');
  return [...names].some((name) => blank(before[name]) !== blank(after[name]));
}

// feat -> minor, a breaking change (type! or BREAKING CHANGE) -> major (minor while 0.x), anything else -> patch.
export function bump([major, minor, patch], subjects, bodies = []) {
  const breaking = subjects.some((s) => /^\w+(\([^)]*\))?!:/.test(s)) || bodies.some((b) => /^BREAKING[ -]CHANGE:/m.test(b));
  if (breaking) return major === 0 ? [0, minor + 1, 0] : [major + 1, 0, 0];
  if (subjects.some((s) => /^feat(\([^)]*\))?:/.test(s))) return [major, minor + 1, 0];
  return [major, minor, patch + 1];
}

export function decide({ tags, toolVersion, changed, subjects, bodies }) {
  const own = parseVersion(toolVersion);
  if (!own) throw new Error(`TOOL_VERSION ${JSON.stringify(toolVersion)} is not X.Y.Z`);
  const last = latestTag(tags);
  if (!last) return { release: true, version: own.join("."), reason: "no release yet" };
  if (!changed) return { release: false, reason: `the analyzer and action.yml are the same as in ${last}` };
  // TOOL_VERSION is a floor: raise it by hand to choose a bigger version.
  const bumped = bump(parseVersion(last), subjects, bodies);
  const next = compareVersions(own, bumped) > 0 ? own : bumped;
  return { release: true, version: next.join("."), previous: last, reason: `changed since ${last}` };
}

// git comes from the runner's PATH, as every workflow step already assumes.
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }); // NOSONAR

export function analyzerFile(dir = ".") {
  const files = readdirSync(dir).filter((f) => /_analyze\.py$/.test(f));
  if (files.length !== 1) throw new Error(`expected one *_analyze.py at the root, found ${files.length}`);
  return join(dir, files[0]);
}

export function stamp(version, dir = ".") {
  if (!parseVersion(version)) throw new Error(`not a version: ${version}`);
  const file = analyzerFile(dir);
  const source = readFileSync(file, "utf8");
  if (!VERSION_LINE.test(source)) throw new Error("no TOOL_VERSION line in the analyzer");
  writeFileSync(file, source.replace(VERSION_LINE, `TOOL_VERSION = "${version}"`));
}

function plan() {
  const tags = git("tag", "--list", "v*").split("\n").filter(Boolean);
  const last = latestTag(tags);
  const shipped = [analyzerFile().replace(/^\.\//, ""), "action.yml"];
  const at = (ref) =>
    Object.fromEntries(shipped.map((f) => {
      try {
        return [f, git("show", `${ref}:${f}`)];
      } catch {
        return [f, ""];
      }
    }));
  const entries = last
    ? git("log", "--format=%s%x1f%b%x1e", `${last}..HEAD`).split("\x1e").map((e) => e.trim()).filter(Boolean).map((e) => e.split("\x1f"))
    : [];
  return decide({
    tags,
    toolVersion: VERSION_LINE.exec(readFileSync(analyzerFile(), "utf8"))?.[1] ?? "",
    changed: last ? shippedChanged(at(last), at("HEAD")) : true,
    subjects: entries.map((e) => e[0]),
    bodies: entries.map((e) => e[1] ?? ""),
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [command, arg] = process.argv.slice(2);
  if (command === "plan") console.log(JSON.stringify(plan()));
  else if (command === "stamp") stamp(arg);
  else {
    console.error("usage: action-auto-release.mjs plan | stamp X.Y.Z");
    process.exit(2);
  }
}
