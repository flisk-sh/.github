import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { plan } from "./template-auto-release.mjs";

// A repository with one released commit. commit(message, { path: text }) adds one on top.
function template(t, { tag = "v1.0.0" } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "template-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd: dir, encoding: "utf8" });
  const commit = (message, files) => {
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), text);
    }
    git("add", "-A");
    git("commit", "-qm", message);
  };
  git("init", "-q");
  commit("feat: start", { "app.js": "1", ".github/workflows/gel.yml": "pin 1" });
  if (tag) git("tag", tag);
  return { dir, commit, git };
}

test("a new feature in the app is a minor release, a fix or a dependency update a patch", (t) => {
  const { dir, commit } = template(t);
  commit("chore(deps): bump react", { "package-lock.json": "2" });
  assert.deepEqual([plan(dir).release, plan(dir).version], [true, "1.0.1"]);
  commit("feat: a to-do list", { "app.js": "2" });
  assert.deepEqual([plan(dir).version, plan(dir).previous], ["1.1.0", "v1.0.0"]);
});

test("a breaking change is a major release", (t) => {
  const { dir, commit } = template(t);
  commit("feat!: needs Node 26", { "package.json": "{}" });
  assert.equal(plan(dir).version, "2.0.0");
});

test("upkeep of the repository releases nothing and does not raise the version of the next release", (t) => {
  const { dir, commit } = template(t);
  commit("feat(ci): a new check", { ".github/workflows/gel.yml": "pin 2", "docs/gel.json": "{}", "AGENTS.md": "x" });
  assert.equal(plan(dir).release, false);
  commit("fix: a typo on the page", { "app.js": "2" });
  assert.equal(plan(dir).version, "1.0.1");
});

test("nothing new, and a change that was reverted, release nothing", (t) => {
  const { dir, commit } = template(t);
  assert.equal(plan(dir).release, false);
  commit("feat: try", { "app.js": "2" });
  commit("revert: try", { "app.js": "1" });
  assert.equal(plan(dir).release, false);
});

test("the newest version counts, not the newest tag, and a template without a release starts at 1.0.0", (t) => {
  const { dir, commit, git } = template(t);
  git("tag", "v1.10.0");
  git("tag", "v1.9.0");
  commit("fix: x", { "app.js": "2" });
  assert.equal(plan(dir).version, "1.10.1");
  assert.equal(plan(template(t, { tag: null }).dir).version, "1.0.0");
});
