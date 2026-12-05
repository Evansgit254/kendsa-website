import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  LOCAL_DATABASE_IN_USE,
  startLocalDatabase,
} from "../../scripts/lib/local-db.mjs";

const migrationsDir = join(process.cwd(), "db", "migrations");
const folder = mkdtempSync(join(tmpdir(), "kendsa-lock-test-"));
const quiet = () => {};

afterAll(() => rmSync(folder, { recursive: true, force: true }));

// Two processes that open one PGlite folder at once can damage it, which is
// what a second `npm run dev` would do (spec section 15.6).
describe("the local database's lock", () => {
  it("refuses a folder that another running process has open", async () => {
    const dataDir = join(folder, "in-use");
    // This test's parent process stands in for the other `npm run dev`.
    writeFileSync(`${dataDir}.lock`, String(process.ppid));

    await expect(
      startLocalDatabase({ dataDir, migrationsDir, log: quiet }),
    ).rejects.toMatchObject({ code: LOCAL_DATABASE_IN_USE });
    // Nothing was opened or created.
    expect(existsSync(dataDir)).toBe(false);
  });

  it("takes over a lock left by a process that has ended, and frees its own", async () => {
    const dataDir = join(folder, "stale");
    const ended = spawnSync(process.execPath, ["-e", ""]).pid;
    writeFileSync(`${dataDir}.lock`, String(ended));

    const database = await startLocalDatabase({
      dataDir,
      migrationsDir,
      log: quiet,
    });
    expect(await database.db.query("select 1 as one", [])).toEqual([
      { one: 1 },
    ]);
    expect(existsSync(`${dataDir}.lock`)).toBe(true);

    await database.close();
    expect(existsSync(`${dataDir}.lock`)).toBe(false);
  }, 30_000);
});
