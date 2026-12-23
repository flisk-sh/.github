import assert from "node:assert/strict";
import test from "node:test";

import { check, parseChecks, probe, safeDeploy, syntaxError } from "./safe-deploy.mjs";

const V1 = "11111111-1111-1111-1111-111111111111";
const URL_ = "https://site.example";

// A site whose live version decides what it answers: V1 is good, "v2" is what `site.next` says.
function world({ next = "good", before = "good", deployFails = false, statusFails = false, rollbackFails = false } = {}) {
  const state = { live: before, commands: [], log: [] };
  const fetchImpl = async (url) => {
    const path = new URL(url).pathname;
    if (state.live === "blocked") return new Response("", { status: 403, headers: { "cf-mitigated": "challenge" } });
    if (state.live === "down") return new Response("boom", { status: 500 });
    if (path === "/app.js") return new Response(state.live === "bad-script" ? "render(1));" : "render(1);", { status: state.live === "no-script" ? 404 : 200 });
    if (path === "/login") return new Response(null, { status: 302, headers: { location: "https://login.example/start" } });
    return new Response('<h1>Hi</h1><script src="/app.js"></script><script src="https://elsewhere/x.js"></script>');
  };
  const run = (argv) => {
    state.commands.push(argv.join(" "));
    if (argv[0] === "bash") {
      state.live = next;
      return { code: deployFails ? 1 : 0, stdout: "" };
    }
    if (argv.includes("status")) {
      return statusFails ? { code: 1, stdout: "" } : { code: 0, stdout: JSON.stringify({ versions: [{ version_id: V1, percentage: 100 }] }) };
    }
    if (argv.includes("rollback")) {
      if (rollbackFails) return { code: 1, stdout: "" };
      state.live = "good";
    }
    return { code: 0, stdout: "" };
  };
  const deploy = (options = {}) =>
    safeDeploy(
      { url: URL_, checks: "/ 200 <h1>Hi\n/login 302 https://login.example/", deploy: "ship it", ...options },
      { run, fetchImpl, sleep: async () => {}, log: (line) => state.log.push(line) },
    );
  const rolledBack = () => state.commands.some((c) => c.includes("rollback"));
  return { state, deploy, fetchImpl, rolledBack };
}

test("a good deploy stays", async () => {
  const w = world();
  assert.equal(await w.deploy(), 0);
  assert.equal(w.rolledBack(), false);
});

for (const next of ["down", "no-script", "bad-script"]) {
  test(`a deploy that leaves the site ${next} is rolled back and the run fails`, async () => {
    const w = world({ next });
    assert.equal(await w.deploy(), 1);
    assert.ok(w.state.commands.some((c) => c.startsWith(`npx --yes wrangler@4 rollback ${V1} --yes`)));
    assert.match(w.state.log.at(-1), /^::error::.*rolled back.*works again/);
  });
}

test("a deploy command that fails halfway is still checked and rolled back", async () => {
  const w = world({ next: "down", deployFails: true });
  assert.equal(await w.deploy(), 1);
  assert.equal(w.rolledBack(), true);
});

test("a deploy command that fails and changes nothing just fails", async () => {
  const w = world({ deployFails: true });
  assert.equal(await w.deploy(), 1);
  assert.equal(w.rolledBack(), false);
});

test("a site that was broken before the deploy is never rolled back", async () => {
  const w = world({ before: "down", next: "down" });
  assert.equal(await w.deploy(), 1);
  assert.equal(w.rolledBack(), false);
});

test("an unreadable live version means no rollback, and the run says so", async () => {
  const w = world({ next: "down", statusFails: true });
  assert.equal(await w.deploy(), 1);
  assert.equal(w.rolledBack(), false);
  assert.match(w.state.log.at(-1), /live version before is unknown/);
});

test("a challenge is not proof of breakage: warn, do not roll back", async () => {
  const w = world({ before: "blocked", next: "blocked" });
  assert.equal(await w.deploy(), 0);
  assert.equal(w.rolledBack(), false);
  assert.match(w.state.log.at(-1), /^::warning::/);
});

test("a failed rollback asks for a person", async () => {
  const w = world({ next: "down", rollbackFails: true });
  assert.equal(await w.deploy(), 1);
  assert.match(w.state.log.at(-1), /needs a person/);
});

test("a drill rolls a good deploy back and passes", async () => {
  const w = world();
  assert.equal(await w.deploy({ drill: true }), 0);
  assert.equal(w.rolledBack(), true);
  assert.match(w.state.log.at(-1), /Drill passed/);
});

test("one bad answer while a version spreads is retried", async () => {
  const w = world();
  let first = true;
  const flaky = async (url) => {
    if (first) {
      first = false;
      return new Response("", { status: 503 });
    }
    return w.fetchImpl(url);
  };
  assert.equal(await check(URL_, parseChecks("/ 200"), { fetchImpl: flaky, sleep: async () => {}, log: () => {} }), "ok");
});

test("a script is parsed the way the page loads it, and never run", () => {
  assert.match(syntaxError("f(1));"), /^SyntaxError/);
  assert.equal(syntaxError("process.exit(1)"), "");
  assert.equal(syntaxError('import x from "/x.js"; await x();', { module: true }), "");
  assert.match(syntaxError('import x from "/x.js";'), /^SyntaxError/);
});

test("a script tag that holds no JavaScript is not parsed", async () => {
  const fetchImpl = async (url) => new Response(new URL(url).pathname === "/" ? '<script type="importmap" src="/map.json"></script><script type="module" src="/m.js"></script>' : url.endsWith("map.json") ? '{"imports":{}}' : "await f();");
  assert.deepEqual(await probe(URL_, parseChecks("/ 200"), fetchImpl), []);
});

test("no answer is a problem, and its message stays on one line", async () => {
  const found = await probe(URL_, parseChecks("/ 200"), async () => {
    throw new Error("refused\n::error::forged");
  });
  assert.deepEqual(found, ["/: no answer (refused ::error::forged)"]);
});

test("check lines are parsed, and a bad one is refused", () => {
  assert.deepEqual(parseChecks('\n# note\n/ 200 href="/a b"\n/me 401\n'), [
    { path: "/", status: 200, text: 'href="/a b"' },
    { path: "/me", status: 401, text: "" },
  ]);
  assert.throws(() => parseChecks("health 200"), /bad check line/);
});

test("without checks the address itself must answer 200, path included", async () => {
  const asked = [];
  const code = await safeDeploy(
    { url: "https://site.example/health", deploy: "ship it" },
    {
      run: (argv) => ({ code: argv.includes("status") ? 1 : 0, stdout: "" }),
      fetchImpl: async (url) => (asked.push(url), new Response("ok")),
      sleep: async () => {},
      log: () => {},
    },
  );
  assert.equal(code, 0);
  assert.deepEqual([...new Set(asked)], ["https://site.example/health"]);
});
