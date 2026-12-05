// Runs a command with a local database behind it (spec section 15.6):
//
//   node scripts/with-local-db.mjs -- next dev
//   node scripts/with-local-db.mjs --fresh -- npm run start
//
// When DATABASE_URL is set, the command runs against that database and no
// local one is started. Otherwise a local database is opened in .data/pglite,
// or in a throwaway folder with --fresh, and the command is given its address
// in LOCAL_DATABASE_URL and LOCAL_DATABASE_TOKEN.
//
// With LOCAL_ADMIN_EMAIL and LOCAL_ADMIN_PASSWORD set, an account with that
// sign-in is made in the local database if there is none. LOCAL_ADMIN_USERNAME
// and LOCAL_ADMIN_NAME are optional. The end-to-end tests use this, and so can
// a developer, from .env.local. It is for the local database only: it never
// runs against DATABASE_URL, and it does not apply the rule on password length
// that `npm run admin:create` does.

import { spawn } from "node:child_process";
import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { emailProblem, usernameProblem } from "./lib/accounts.mjs";
import { LOCAL_DATABASE_IN_USE, startLocalDatabase } from "./lib/local-db.mjs";
import { hashPassword } from "./lib/password.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

const args = process.argv.slice(2);
const split = args.indexOf("--");
const flags = split === -1 ? [] : args.slice(0, split);
const command = split === -1 ? args : args.slice(split + 1);
if (command.length === 0) {
  console.error("Usage: node scripts/with-local-db.mjs [--fresh] -- <command>");
  process.exit(1);
}

const THROWAWAY_PREFIX = "kendsa-db-";

/**
 * Removes throwaway databases whose run has ended. A test runner can stop this
 * script without giving it the chance to tidy up after itself.
 */
function sweepThrowaways() {
  for (const name of readdirSync(tmpdir())) {
    if (!name.startsWith(THROWAWAY_PREFIX)) continue;
    const dir = join(tmpdir(), name);
    try {
      const owner = Number(readFileSync(join(dir, "owner.pid"), "utf8"));
      // Signal 0 only asks whether the process is there.
      process.kill(owner, 0);
    } catch {
      rmSync(dir, { recursive: true, force: true });
    }
  }
}

const env = { ...process.env };
let database = null;
let throwaway = null;

if (!env.DATABASE_URL?.trim()) {
  const fresh = flags.includes("--fresh");
  if (fresh) {
    sweepThrowaways();
    throwaway = mkdtempSync(join(tmpdir(), THROWAWAY_PREFIX));
    writeFileSync(join(throwaway, "owner.pid"), String(process.pid));
  }
  const dataDir = throwaway
    ? join(throwaway, "pglite")
    : (env.LOCAL_DATABASE_DIR ?? join(root, ".data", "pglite"));

  try {
    database = await startLocalDatabase({
      dataDir,
      migrationsDir: join(root, "db", "migrations"),
      seedFiles: [
        join(root, "db", "seed.sql"),
        join(root, "db", "local-fixtures.sql"),
      ],
      // A throwaway database is for one run of the tests, so scripts are not
      // pointed at it.
      infoFile: fresh ? undefined : join(root, ".data", "local-db.json"),
      log: (line) => console.log(`[local database] ${line}`),
    });
  } catch (error) {
    if (error.code !== LOCAL_DATABASE_IN_USE) throw error;
    // Another `npm run dev` has the database open. Nothing was started, so
    // there is nothing to tidy up, and its files are left alone.
    console.error(`[local database] ${error.message}`);
    process.exit(1);
  }
  console.log(`[local database] Ready, with its data in ${dataDir}`);

  const email = env.LOCAL_ADMIN_EMAIL?.trim().toLowerCase();
  const username = env.LOCAL_ADMIN_USERNAME?.trim().toLowerCase() || null;
  const password = env.LOCAL_ADMIN_PASSWORD;
  if (email && password) {
    const problem =
      emailProblem(email) ?? (username ? usernameProblem(username) : null);
    if (problem) {
      console.error(`[local database] No account was made. ${problem}`);
    } else {
      const existing = await database.db.query(
        "select 1 from admin_users where lower(email) = $1 or username = $2",
        [email, username],
      );
      if (existing.length === 0) {
        await database.db.query(
          "insert into admin_users (email, name, username, password_hash) values ($1, $2, $3, $4)",
          [
            email,
            env.LOCAL_ADMIN_NAME ?? "Local Officer",
            username,
            await hashPassword(password),
          ],
        );
        console.log(
          `[local database] Made the account ${username ? `${username} (${email})` : email}`,
        );
      }
    }
  }

  env.LOCAL_DATABASE_URL = database.url;
  env.LOCAL_DATABASE_TOKEN = database.token;
}

const child = spawn(command[0], command.slice(1), {
  env,
  stdio: "inherit",
  shell: process.platform === "win32",
});

let closing = false;
async function finish(code) {
  if (closing) return;
  closing = true;
  await database?.close().catch(() => {});
  if (throwaway) rmSync(throwaway, { recursive: true, force: true });
  process.exit(code);
}

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => child.kill(signal));
}
child.on("error", (error) => {
  console.error(error.message);
  finish(1);
});
child.on("exit", (code, signal) => finish(code ?? (signal ? 1 : 0)));
