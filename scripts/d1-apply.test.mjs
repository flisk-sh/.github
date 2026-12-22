import { test } from "node:test";
import assert from "node:assert/strict";
import { bringUpToDate, missing, withDatabaseIds } from "./d1-apply.mjs";

// A fake wrangler: `live` is what the remote database holds; applying adds what `gives` lists.
function fake({ want, live, schemaGives = [], migrationGives = [] }) {
  const writes = [];
  const have = [...live];
  const d1 = (where, args) => {
    if (args.includes("--json")) return JSON.stringify([{ results: (where === "local" ? want : have).map((x) => ({ x })) }]);
    if (where === "remote") {
      writes.push(args[0]);
      have.push(...(args[0] === "migrations" ? migrationGives : schemaGives));
    }
    return "";
  };
  return { d1, writes };
}
const run = (db, opts) => bringUpToDate({ d1: db.d1, log: () => {}, ...opts });

test("missing lists what the live database lacks", () => {
  assert.deepEqual(missing(["a.id", "a.name"], ["a.id", "b.id"]), ["a.name"]);
});

test("nothing is written when the live database already has everything", () => {
  const db = fake({ want: ["a.id"], live: ["a.id", "other.id"] });
  run(db, { schema: "CREATE TABLE IF NOT EXISTS a (id)" });
  assert.deepEqual(db.writes, []);
});

test("schema.sql is applied when a table is missing", () => {
  const db = fake({ want: ["a.id", "b.id"], live: ["a.id"], schemaGives: ["b.id"] });
  run(db, { schema: "CREATE TABLE IF NOT EXISTS b (id)" });
  assert.deepEqual(db.writes, ["execute"]);
});

test("a column schema.sql cannot add stops the deploy and is named", () => {
  const db = fake({ want: ["a.id", "a.scope"], live: ["a.id"] });
  assert.throws(() => run(db, { schema: "CREATE TABLE IF NOT EXISTS a (id, scope)" }), /a\.scope.*migrations/);
});

test("migrations are applied on every deploy", () => {
  const db = fake({ want: ["a.id", "a.owner"], live: ["a.id"], migrationGives: ["a.owner"] });
  run(db, { migrations: true });
  assert.deepEqual(db.writes, ["migrations"]);
});

test("a repository without a database file is left alone", () => {
  const db = fake({ want: [], live: [] });
  run(db, {});
  assert.deepEqual(db.writes, []);
});

// A fake account with these databases; `makes` false is a create that did nothing.
function account(dbs, makes = true) {
  const calls = [];
  const wrangler = (args) => {
    calls.push(args.join(" "));
    if (args[0] === "list") return JSON.stringify(dbs);
    if (makes) dbs.push({ name: args[1], uuid: `id-of-${args[1]}` });
    return "";
  };
  return { calls, opts: { wrangler, log: () => {} } };
}
const NEW = '[[d1_databases]]\nbinding = "DB"\ndatabase_name = "people"\n\n[vars]\nA = "1"\n';

test("a config where every database has its id is left alone, and nothing is asked", () => {
  const { calls, opts } = account([]);
  const toml = '[[d1_databases]]\nbinding = "DB"\ndatabase_name = "a"\ndatabase_id = "1"\n';
  assert.equal(withDatabaseIds(toml, opts), toml);
  assert.equal(withDatabaseIds('name = "w"\n', opts), 'name = "w"\n');
  assert.deepEqual(calls, []);
});

test("a database that exists is found by its name and never created again", () => {
  const { calls, opts } = account([{ name: "people-old", uuid: "no" }, { name: "people", uuid: "yes" }]);
  assert.match(withDatabaseIds(NEW, opts), /^\[\[d1_databases\]\]\ndatabase_id = "yes"\nbinding = "DB"/);
  assert.deepEqual(calls, ["list --json"]);
});

test("a new database is created once, in the EU, next to one that has its id", () => {
  const { calls, opts } = account([]);
  const toml = withDatabaseIds(`[[d1_databases]]\nbinding = "OLD"\ndatabase_id = "1"\n${NEW}`, opts);
  assert.match(toml, /binding = "OLD"\ndatabase_id = "1"\n\[\[d1_databases\]\]\ndatabase_id = "id-of-people"/);
  assert.equal(toml.match(/database_id/g).length, 2);
  assert.deepEqual(calls, ["list --json", "create people --jurisdiction=eu", "list --json"]);
});

test("no name, or a database that was not created, stops the deploy", () => {
  assert.throws(() => withDatabaseIds('[[d1_databases]]\nbinding = "DB"\n', account([]).opts), /database_name/);
  assert.throws(() => withDatabaseIds(NEW, account([], false).opts), /not created/);
});
