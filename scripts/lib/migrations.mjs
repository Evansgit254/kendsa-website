// Applies the numbered SQL files in a folder, each one once (spec section
// 8.1). What has run is recorded in the schema_migrations table.
//
// `db` is anything with two methods:
//   exec(text)            runs SQL that may hold several statements
//   query(text, params)   runs one statement and returns its rows

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** The migration files in a folder, in the order they run. */
export function listMigrations(dir) {
  return readdirSync(dir)
    .filter((name) => /^\d+_.+\.sql$/.test(name))
    .sort();
}

/**
 * Applies every migration that has not run yet and returns their names. Each
 * file runs in a transaction, so one that fails leaves nothing behind.
 */
export async function applyMigrations(db, dir, log = console.log) {
  await db.exec(`
    create table if not exists schema_migrations (
      name       text primary key,
      applied_at timestamptz not null default now()
    )`);

  const rows = await db.query("select name from schema_migrations", []);
  const done = new Set(rows.map((row) => row.name));
  const applied = [];

  for (const name of listMigrations(dir)) {
    if (done.has(name)) continue;

    const sql = readFileSync(join(dir, name), "utf8");
    await db.exec("begin");
    try {
      await db.exec(sql);
      await db.query("insert into schema_migrations (name) values ($1)", [
        name,
      ]);
      await db.exec("commit");
    } catch (error) {
      await db.exec("rollback");
      throw new Error(`Migration ${name} failed: ${error.message}`, {
        cause: error,
      });
    }

    log(`Applied ${name}`);
    applied.push(name);
  }

  return applied;
}
