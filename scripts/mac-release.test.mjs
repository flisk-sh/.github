import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { SIGNER, inCheckout, installer, plan, publish, stamp } from "./mac-release.mjs";

const folder = (t) => {
  const dir = mkdtempSync(join(tmpdir(), "mac-release-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
};
const sum = (text) => createHash("sha256").update(text).digest("hex");

function app(t, tag = "v0.6.1") {
  const dir = folder(t);
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false", ...args], { cwd: dir, encoding: "utf8" });
  const commit = (message, files) => {
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), text);
    }
    git("add", "-A");
    git("commit", "-qm", message);
  };
  git("init", "-q");
  commit("start", { "package.json": '{\n  "name": "a",\n  "version": "0.6.1"\n}\n', "app/a.ts": "1", "website/index.html": "1" });
  if (tag) git("tag", tag);
  return { dir, commit, plan: () => plan({ cwd: dir, paths: ["app", "package.json"] }) };
}

test("a merge that changes the app is the next patch, a feature the next minor, and one that does not is no release", (t) => {
  const a = app(t);
  assert.equal(a.plan().release, false);
  a.commit("the website", { "website/index.html": "2" });
  assert.equal(a.plan().release, false);
  a.commit("Fix a thing", { "app/a.ts": "2" });
  assert.deepEqual([a.plan().release, a.plan().version, a.plan().previous], [true, "0.6.2", "v0.6.1"]);
  a.commit("feat: a thing", { "app/a.ts": "3" });
  assert.equal(a.plan().version, "0.7.0");
});

test("a change that was taken back is no release", (t) => {
  const a = app(t);
  a.commit("Change", { "app/a.ts": "2" });
  a.commit("Revert", { "app/a.ts": "1" });
  assert.equal(a.plan().release, false);
});

test("a version raised by hand is the version, and the first release takes it as it is", (t) => {
  const a = app(t);
  a.commit("feat: big", { "package.json": '{ "version": "0.8.0" }', "app/a.ts": "2" });
  assert.equal(a.plan().version, "0.8.0");
  assert.equal(app(t, null).plan().version, "0.6.1");
});

test("the version is written into package.json or a plain file, and nothing else changes", (t) => {
  const dir = folder(t);
  writeFileSync(join(dir, "package.json"), '{\n  "version": "0.6.1",\n  "dependencies": { "x": "1.0.0" }\n}\n');
  stamp(join(dir, "package.json"), "0.6.2");
  assert.equal(readFileSync(join(dir, "package.json"), "utf8"), '{\n  "version": "0.6.2",\n  "dependencies": { "x": "1.0.0" }\n}\n');
  writeFileSync(join(dir, "VERSION"), "1.0.0\n");
  stamp(join(dir, "VERSION"), "1.0.1");
  assert.equal(readFileSync(join(dir, "VERSION"), "utf8"), "1.0.1\n");
});

// Stands in for gh: keeps what was asked, and answers from `answers` by the first words of the command.
function fakeGh(answers) {
  const asked = [];
  const gh = (...args) => {
    asked.push(args.join(" "));
    const key = Object.keys(answers).find((k) => args.join(" ").startsWith(k));
    const answer = answers[key];
    return typeof answer === "function" ? answer(args) : (answer ?? "");
  };
  return { gh, asked };
}

function release(t, { list = [], digest = `sha256:${sum("zip")}` } = {}) {
  const zip = join(folder(t), "App.zip");
  writeFileSync(zip, "zip");
  const { gh, asked } = fakeGh({ "release list": JSON.stringify(list), "release view": JSON.stringify({ assets: [{ name: "App.zip", digest }] }) });
  return { asked, diskImage: () => writeFileSync(zip.replace(/zip$/, "dmg"), "dmg"), go: () => publish({ version: "0.8.0", name: "App", zip, commit: "abc", gh }) };
}

test("a release is a draft until GitHub holds the zip that was built", (t) => {
  const r = release(t, { list: [{ tagName: "v0.8.0", isDraft: true }, { tagName: "v0.7.0", isDraft: true }] });
  assert.deepEqual(r.go(), { version: "0.8.0", published: true, sha256: sum("zip") });
  assert.deepEqual(r.asked.map((a) => a.split(" ").slice(0, 3).join(" ")), ["release list --limit", "release delete v0.8.0", "release create v0.8.0", "release view v0.8.0", "release edit v0.8.0"]);
  assert.match(r.asked[2], /--draft --target abc --title App 0\.8\.0 --generate-notes/);
});

test("a disk image beside the zip is published with it", (t) => {
  const r = release(t);
  r.diskImage();
  r.go();
  assert.match(r.asked.find((a) => a.startsWith("release create")), /App\.zip \S+App\.dmg$/);
});

test("another zip on GitHub than the one that was built is never published", (t) => {
  const r = release(t, { digest: "sha256:other" });
  assert.throws(r.go, /stays a draft/);
  assert.ok(!r.asked.some((a) => a.startsWith("release edit")));
});

test("a public version is left alone", (t) => {
  const r = release(t, { list: [{ tagName: "v0.8.0", isDraft: false }] });
  assert.equal(r.go().published, false);
  assert.equal(r.asked.length, 1);
});

function script(t, { digest = `sha256:${sum("new")}`, verify = "" } = {}) {
  const file = join(folder(t), "install.sh");
  const before = `#!/bin/sh\nversion=0.6.1\nsha256=${sum("old")}\nmain() { echo "$version"; }\n`;
  writeFileSync(file, before);
  const { gh, asked } = fakeGh({
    api: JSON.stringify({ tag_name: "v0.8.0", assets: [{ name: "App.zip", digest }] }),
    "release download": (args) => writeFileSync(join(args.at(-1), "App.zip"), "new"),
    "attestation verify": verify,
  });
  return { file, before, asked, go: () => installer({ file, asset: "App.zip", repo: "flisk-sh/app", gh }), text: () => readFileSync(file, "utf8") };
}

test("the installer gets the version and checksum of the latest release, after its signature is checked", (t) => {
  const s = script(t);
  assert.equal(s.go().changed, true);
  assert.equal(s.text(), s.before.replace("0.6.1", "0.8.0").replace(sum("old"), sum("new")));
  assert.match(s.asked.find((a) => a.startsWith("attestation")), new RegExp(`--repo flisk-sh/app --signer-workflow ${SIGNER} --source-ref refs/heads/main`));
  assert.equal(s.go().changed, false);
});

test("a zip that our workflow did not sign changes nothing", (t) => {
  const s = script(t, { verify: () => { throw new Error("no attestation"); } });
  assert.throws(s.go, /no attestation/);
  assert.equal(s.text(), s.before);
});

test("a path that leads out of the checkout is refused", () => {
  assert.equal(inCheckout("site/install.sh", "/work/app"), "/work/app/site/install.sh");
  for (const out of ["../other/install.sh", "/etc/profile", "../app-2/x"]) assert.throws(() => inCheckout(out, "/work/app"), /not in the checkout/);
});
