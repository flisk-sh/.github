// Brings a Worker's D1 database up to date before a deploy, and stops the deploy when it cannot (deploy-worker.yml).
//   schema.sql    CREATE ... IF NOT EXISTS only. Applied when the live database lacks a table, column or index.
//   migrations/   `wrangler d1 migrations apply`, which runs each file once.
// Then the live database must hold every table, column and index of a fresh database built from the same files.
// schema.sql cannot add a column to a table that already exists: put that change in migrations/.
// Run in the repository root, with BUNX set to the full path of bunx.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const SHAPE =
  "SELECT m.name || '.' || p.name AS x FROM sqlite_master m JOIN pragma_table_info(m.name) p " +
  "WHERE m.type = 'table' AND substr(m.name, 1, 1) <> '_' AND substr(m.name, 1, 7) <> 'sqlite_' " +
  "UNION ALL SELECT 'index ' || name FROM sqlite_master WHERE type = 'index' AND substr(name, 1, 1) <> '_' AND substr(name, 1, 7) <> 'sqlite_'";

export const missing = (want, have) => want.filter((x) => !new Set(have).has(x));

/** `d1(where, args)` runs `wrangler d1 <args>` against "local" or "remote" and returns its output. */
export function bringUpToDate({ d1, binding = "DB", schema, migrations, log = console.log }) {
  if (!schema && !migrations) return log("No schema.sql and no migrations/: nothing to apply.");
  const shape = (where) => JSON.parse(d1(where, ["execute", binding, "--json", `--command=${SHAPE}`]))[0].results.map((r) => r.x);
  const applySchema = (where) => d1(where, ["execute", binding, `--command=${schema}`]);
  const migrate = (where) => d1(where, ["migrations", "apply", binding]);

  if (schema) applySchema("local");
  if (migrations) migrate("local");
  const want = shape("local");

  if (schema && missing(want, shape("remote")).length) {
    log("The live database lacks something: applying schema.sql.");
    applySchema("remote");
  }
  if (migrations) migrate("remote");

  const still = missing(want, shape("remote"));
  if (still.length) {
    throw new Error(`The live database still lacks: ${still.join(", ")}. A column added to an existing table needs a file in migrations/.`);
  }
  log(`The live database has all ${want.length} columns and indexes the code expects.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const local = mkdtempSync(join(tmpdir(), "d1-"));
  const d1 = (where, args) =>
    execFileSync(process.env.BUNX, ["wrangler@4", "d1", ...args, ...(where === "local" ? ["--local", `--persist-to=${local}`] : ["--remote"])], {
      encoding: "utf8",
      env: { ...process.env, CI: "true", WRANGLER_HIDE_BANNER: "true" },
      stdio: ["ignore", "pipe", "inherit"],
    });
  bringUpToDate({
    d1,
    schema: existsSync("schema.sql") ? readFileSync("schema.sql", "utf8") : undefined,
    migrations: existsSync("migrations") && readdirSync("migrations").some((f) => f.endsWith(".sql")),
  });
}
