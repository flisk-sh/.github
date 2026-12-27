import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const workflow = readFileSync(new URL("../.github/workflows/release-gate.yml", import.meta.url), "utf8");
const script = workflow.split("        run: |\n")[1].replace(/^ {10}/gm, "");

const GREEN = "Build\tcompleted\tsuccess\n";
const RED = "Build\tcompleted\tfailure\n";
const RUNNING = "Build\tin_progress\t\n";
const timeout = (printed = "") => ({ printed, exit: 1 });

// Runs the gate's script with a `gh` that gives one answer per call (the last one repeats) and a `sleep` that returns at once.
function gate(t, answers, { require = "", wait = "20" } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "gate-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const bin = join(dir, "bin");
  mkdirSync(bin);
  const command = (name, body) => {
    writeFileSync(join(bin, name), `#!/bin/bash\n${body}\n`);
    chmodSync(join(bin, name), 0o755);
  };
  answers.forEach((answer, i) => {
    const { printed, exit } = typeof answer === "string" ? { printed: answer, exit: 0 } : answer;
    writeFileSync(join(dir, `answer-${i + 1}`), printed);
    writeFileSync(join(dir, `exit-${i + 1}`), String(exit));
  });
  command("gh", `n=$(( $(cat "${dir}/calls" 2>/dev/null || echo 0) + 1 )); echo $n > "${dir}/calls"
[ $n -gt ${answers.length} ] && n=${answers.length}
cat "${dir}/answer-$n"; exit "$(cat "${dir}/exit-$n")"`);
  command("sleep", "exit 0");
  writeFileSync(join(dir, "gate.sh"), script);
  const run = spawnSync("bash", ["-e", "gate.sh"], {
    cwd: dir,
    encoding: "utf8",
    timeout: 20_000,
    env: { PATH: `${bin}:${process.env.PATH}`, REPO: "o/r", SHA: "abc1234def", REQUIRE: require, IGNORE: "^(Release gate|release|publish)", WAIT: wait, GITHUB_STEP_SUMMARY: join(dir, "summary") },
  });
  const calls = existsSync(join(dir, "calls")) ? Number(readFileSync(join(dir, "calls"), "utf8")) : 0;
  return { passed: run.status === 0, out: run.stdout, calls };
}

test("green checks pass, and running ones are waited for", (t) => {
  assert.equal(gate(t, [GREEN]).passed, true);
  const waited = gate(t, [RUNNING, GREEN]);
  assert.deepEqual([waited.passed, waited.calls], [true, 2]);
});

test("a call to GitHub that fails is tried again", (t) => {
  const run = gate(t, [RUNNING, timeout(), timeout(), GREEN]);
  assert.deepEqual([run.passed, run.calls], [true, 4]);
});

test("the checks a failed call did print are not taken for all of them", (t) => {
  assert.equal(gate(t, [timeout(GREEN), GREEN + "Lint\tcompleted\tfailure\n"]).passed, false);
});

test("GitHub not answering until the wait is over fails and says so", (t) => {
  const run = gate(t, [timeout(GREEN)], { wait: "0" });
  assert.equal(run.passed, false);
  assert.match(run.out, /could not read the checks on abc1234def/);
});

test("a red check, no checks, a missing required check and one still running at the end fail", (t) => {
  assert.match(gate(t, [timeout(), RED]).out, /::error::Build is completed failure/);
  assert.equal(gate(t, [RED]).passed, false);
  const none = gate(t, [""]);
  assert.equal(none.passed, false);
  assert.match(none.out, /no checks ran/);
  assert.equal(gate(t, [GREEN], { require: "Build, Lint" }).passed, false);
  assert.equal(gate(t, [GREEN], { require: "Build" }).passed, true);
  assert.equal(gate(t, [RUNNING], { wait: "0" }).passed, false);
});
