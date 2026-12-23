// The logic of the safe-deploy action (actions/safe-deploy): check the live site, note the live version, deploy, check
// again, and roll back when the site worked before the deploy and is broken after it.
import { spawnSync } from "node:child_process";
import { appendFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const VERSION_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const oneLine = (value) => String(value).replace(/[\r\n]+/g, " ");

class Blocked extends Error {}

export function parseChecks(text) {
  return String(text)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const [, path, status, expected = ""] = line.match(/^(\/\S*)\s+(\d{3})(?:\s+(\S.*))?$/) ?? [];
      if (!path) throw new Error(`bad check line, want "<path> <status> [text]": ${line}`);
      return { path, status: Number(status), text: expected };
    });
}

// Why a browser would refuse this script, or "". Node only parses it (--check), it never runs it. A script that does not
// parse does nothing at all, so the page answers 200 and stays empty (games.flisk.si, 2026-12-23).
export function syntaxError(source, { module = false } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "safe-deploy-"));
  try {
    const file = join(dir, module ? "script.mjs" : "script.cjs");
    writeFileSync(file, source);
    const { status, stderr } = spawnSync(process.execPath, ["--check", file], { encoding: "utf8", timeout: 20_000 });
    // Only a syntax error counts: Node failing for another reason is no proof against the site.
    return status ? stderr?.match(/^SyntaxError: .*$/m)?.[0] ?? "" : "";
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// One pass over the checks. Returns the problems (empty: all good). Throws Blocked when Cloudflare would not let us look.
export async function probe(base, checks, fetchImpl = fetch) {
  const found = [];
  const get = async (path) => {
    let response;
    try {
      response = await fetchImpl(new URL(path, base).href, {
        redirect: "manual",
        headers: { "user-agent": "flisk-safe-deploy" },
        signal: AbortSignal.timeout(20_000),
      });
    } catch (error) {
      found.push(`${path}: no answer (${oneLine(error.message)})`);
      return null;
    }
    if (response.status === 429 || response.headers.get("cf-mitigated")) throw new Blocked(`${path}: blocked with ${response.status}`);
    return response;
  };

  for (const { path, status, text } of checks) {
    const response = await get(path);
    if (!response) continue;
    if (response.status !== status) {
      found.push(`${path}: ${response.status}, expected ${status}`);
      continue;
    }
    if (status >= 300 && status < 400) {
      if (!String(response.headers.get("location")).startsWith(text)) found.push(`${path}: does not redirect to ${text}`);
      continue;
    }
    if (status !== 200) continue;
    const body = await response.text();
    if (text && !body.includes(text)) found.push(`${path}: the page does not contain ${text}`);
    // The page's own scripts and stylesheets: a deploy that loses one leaves a page that answers 200 and does not work.
    // A script that arrives must also parse.
    const assets = [
      ...body.matchAll(/<script\b[^>]*\ssrc="(\/(?!\/)[^"]*)"[^>]*>/g),
      ...body.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*\shref="(\/(?!\/)[^"]*)"/g),
    ];
    for (const [tag, asset] of assets) {
      const loaded = await get(asset);
      if (!loaded) continue;
      if (loaded.status !== 200) {
        found.push(`${asset}: ${loaded.status}, expected 200`);
        continue;
      }
      const type = tag.match(/\stype=["']?([^"'\s>]*)/)?.[1] ?? "";
      if (!tag.startsWith("<script") || !/^(module|(text|application)\/javascript)?$/.test(type)) continue;
      const wrong = syntaxError(await loaded.text(), { module: type === "module" });
      if (wrong) found.push(`${asset}: ${oneLine(wrong)}`);
    }
  }
  return found;
}

// "ok", "broken" or "unknown". Tries again for a while, because a new version takes seconds to reach every location.
export async function check(base, checks, { fetchImpl = fetch, attempts = 6, sleep, log = console.log } = {}) {
  const wait = sleep ?? (() => new Promise((resolve) => setTimeout(resolve, 10_000)));
  for (let attempt = 1; attempt <= attempts; attempt++) {
    let found;
    try {
      found = await probe(base, checks, fetchImpl);
    } catch (error) {
      if (!(error instanceof Blocked)) throw error;
      log(`could not check: ${oneLine(error.message)}`);
      return "unknown";
    }
    if (!found.length) return "ok";
    log(`check ${attempt} of ${attempts}: ${oneLine(found.join("; "))}`);
    if (attempt < attempts) await wait();
  }
  return "broken";
}

// The version that serves the most traffic now, or "" when Wrangler cannot say.
function liveVersion(wrangler, run) {
  const { code, stdout } = run([...wrangler, "deployments", "status", "--json"]);
  if (code !== 0) return "";
  try {
    const { versions } = JSON.parse(stdout.slice(stdout.indexOf("{")));
    const id = [...versions].sort((a, b) => b.percentage - a.percentage)[0].version_id;
    return VERSION_ID.test(id) ? id : "";
  } catch {
    return "";
  }
}

// Returns the exit code of the whole deploy: 0 the new version is live and works (or a drill passed), 1 anything else.
export async function safeDeploy(
  { url, checks = "", deploy, wrangler = "npx --yes wrangler@4", drill = false, commit = "" },
  { run, fetchImpl = fetch, sleep, log = console.log, summary = () => {} },
) {
  const { pathname, search } = new URL(url);
  const list = parseChecks(checks.trim() || `${pathname}${search} 200`);
  const tool = wrangler.trim().split(/\s+/);
  const look = (attempts) => check(url, list, { fetchImpl, attempts, sleep, log });
  const end = (code, message, level) => {
    log(level ? `::${level}::${oneLine(message)}` : oneLine(message));
    summary(`Safe deploy of ${url}: ${oneLine(message)}`);
    return code;
  };

  const before = await look(2);
  const previous = liveVersion(tool, run);
  log(`before the deploy: site ${before}, live version ${previous || "unknown"}`);

  const deployed = run(["bash", "-eo", "pipefail", "-c", deploy], { show: true }).code === 0;
  const after = await look(6);
  const broken = drill || after === "broken";

  if (broken && before === "ok" && previous) {
    if (drill) log("drill: acting as if the checks had failed");
    const reason = drill ? `rollback drill after ${commit}` : `automatic rollback: checks failed after ${commit}`;
    if (run([...tool, "rollback", previous, "--yes", "--message", reason], { show: true }).code !== 0) {
      return end(1, `The rollback to ${previous} failed. The site needs a person now.`, "error");
    }
    if ((await look(6)) !== "ok") return end(1, `Rolled back to ${previous}, but the site still fails its checks.`, "error");
    if (drill) return end(deployed ? 0 : 1, `Drill passed: rolled back to ${previous} and the site works.`);
    return end(1, `The deploy broke the site and was rolled back to ${previous}. The site works again.`, "error");
  }

  if (drill) return end(1, `The drill could not run (site before: ${before}, live version: ${previous || "unknown"}).`, "error");
  if (after === "broken") {
    return end(1, `The site fails its checks. No rollback: ${before === "ok" ? "the live version before is unknown" : "it did not pass before the deploy either"}.`, "error");
  }
  if (!deployed) return end(1, "The deploy command failed.", "error");
  if (after === "unknown") return end(0, "Deployed, but the site could not be checked, so nothing protects this deploy.", "warning");
  if (!previous) return end(0, "Deployed and the site works, but the live version could not be read, so a rollback was not possible.", "warning");
  return end(0, "Deployed and the site passes its checks.");
}

// Runs a command. Its output goes to the job log when `show` is set and is returned otherwise.
function run([command, ...args], { show = false } = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", stdio: show ? "inherit" : ["ignore", "pipe", "inherit"] });
  return { code: result.status ?? 1, stdout: result.stdout ?? "" };
}

if (process.argv[1]?.endsWith("safe-deploy.mjs")) {
  const env = process.env;
  process.exitCode = await safeDeploy(
    {
      url: env.SAFE_URL,
      checks: env.SAFE_CHECKS,
      deploy: env.SAFE_DEPLOY,
      wrangler: env.SAFE_WRANGLER,
      drill: env.SAFE_DRILL === "true",
      commit: env.GITHUB_SHA,
    },
    { run, summary: (line) => env.GITHUB_STEP_SUMMARY && appendFileSync(env.GITHUB_STEP_SUMMARY, `${line}\n`) },
  );
}
