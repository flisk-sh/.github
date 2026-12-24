// Releases a starter template (flisk-template-*) when something a person gets from it changed.
//
// A template is copied, not run from here, so its version is only the tag. package.json keeps the version of the app a
// person starts with. Nothing is written to the repository but the tag and its release. Run in the template's checkout
// of the default branch, with all tags:
//
//   node template-auto-release.mjs plan   prints {"release": false, ...} or {"release": true, "version": "X.Y.Z", ...}

import { execFileSync } from "node:child_process";
import { bump, latestTag, parseVersion } from "./action-auto-release.mjs";

// This repository's own upkeep: GEL pins, workflows, and the documents about it. A change to only these releases nothing.
export const UPKEEP = [".github", ".claude", "docs", "AGENTS.md", "CLAUDE.md", "CODE_OF_CONDUCT.md", "CONTRIBUTING.md", "SECURITY.md"];

// commits: [subject, body] of each commit since the last tag that changed something outside UPKEEP.
export function decide({ tags, commits, changed }) {
  const last = latestTag(tags);
  if (!last) return { release: true, version: "1.0.0", reason: "no release yet" };
  if (!commits.length || !changed) return { release: false, reason: `a person gets the same files as in ${last}` };
  const next = bump(parseVersion(last), commits.map((c) => c[0]), commits.map((c) => c[1] ?? ""));
  return { release: true, version: next.join("."), previous: last, reason: `changed since ${last}` };
}

// git comes from the runner's PATH, as every workflow step already assumes.
const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8" }); // NOSONAR

export function plan(cwd = ".") {
  const tags = git(cwd, "tag", "--list", "v*").split("\n").filter(Boolean);
  const last = latestTag(tags);
  if (!last) return decide({ tags, commits: [], changed: true });
  const shipped = ["--", ".", ...UPKEEP.map((p) => `:(exclude)${p}`)];
  return decide({
    tags,
    // A change that was reverted leaves commits behind and no difference.
    changed: git(cwd, "diff", "--name-only", last, "HEAD", ...shipped).trim() !== "",
    commits: git(cwd, "log", "--format=%s%x1f%b%x1e", `${last}..HEAD`, ...shipped).split("\x1e").map((e) => e.trim()).filter(Boolean).map((e) => e.split("\x1f")),
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv[2] === "plan") console.log(JSON.stringify(plan()));
  else {
    console.error("usage: template-auto-release.mjs plan");
    process.exit(2);
  }
}
