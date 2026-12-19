import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { decide, bump, latestTag, shippedChanged, stamp } from "./action-auto-release.mjs";

const base = { tags: ["v0.2.0", "v0.2.1"], toolVersion: "0.2.1", changed: true, subjects: [], bodies: [] };

test("latest tag is by version, not by text, and ignores tags without v", () => {
  assert.equal(latestTag(["v0.9.0", "v0.10.0", "1.0.1", "v0.2.1"]), "v0.10.0");
  assert.equal(latestTag(["1.0.0"]), null);
});

test("the version line alone is not a change", () => {
  const a = { "x_analyze.py": 'TOOL_VERSION = "0.2.1"\ncode\n', "action.yml": "a" };
  assert.ok(!shippedChanged(a, { ...a, "x_analyze.py": 'TOOL_VERSION = "0.2.2"\ncode\n' }));
  assert.ok(shippedChanged(a, { ...a, "x_analyze.py": 'TOOL_VERSION = "0.2.1"\nother\n' }));
  assert.ok(shippedChanged(a, { ...a, "action.yml": "b" }));
});

test("bump follows conventional commits", () => {
  assert.deepEqual(bump([0, 2, 1], ["fix: a", "ci: b"]), [0, 2, 2]);
  assert.deepEqual(bump([0, 2, 1], ["fix: a", "feat(cli): b"]), [0, 3, 0]);
  assert.deepEqual(bump([0, 2, 1], ["fix!: a"]), [0, 3, 0]);
  assert.deepEqual(bump([1, 0, 2], ["refactor: a"], ["BREAKING CHANGE: inputs renamed"]), [2, 0, 0]);
});

test("nothing is released when nothing users run changed", () => {
  assert.equal(decide({ ...base, changed: false }).release, false);
});

test("the next version follows the last tag, even while TOOL_VERSION stays behind on the branch", () => {
  assert.equal(decide(base).version, "0.2.2");
  assert.equal(decide({ ...base, tags: [...base.tags, "v0.2.2"] }).version, "0.2.3");
});

test("a TOOL_VERSION raised by hand is used", () => {
  assert.equal(decide({ ...base, toolVersion: "1.0.0" }).version, "1.0.0");
});

test("a repository with no release gets its first one at TOOL_VERSION", () => {
  assert.equal(decide({ ...base, tags: [], toolVersion: "0.1.0", changed: false }).version, "0.1.0");
});

test("stamp writes only the version line", () => {
  const dir = mkdtempSync(join(tmpdir(), "auto-release-"));
  writeFileSync(join(dir, "goose_analyze.py"), 'TOOL_NAME = "0.2.1"\nTOOL_VERSION = "0.2.1"\n');
  stamp("0.2.2", dir);
  assert.equal(readFileSync(join(dir, "goose_analyze.py"), "utf8"), 'TOOL_NAME = "0.2.1"\nTOOL_VERSION = "0.2.2"\n');
  assert.throws(() => stamp("nope", dir));
});
