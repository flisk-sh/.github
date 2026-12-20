import { test } from "node:test";
import assert from "node:assert/strict";
import { bringUpToDate, missing } from "./d1-apply.mjs";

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
