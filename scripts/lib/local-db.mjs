// A local database for development and for the end-to-end tests (spec section
// 15.6): PGlite, a Postgres that runs inside this process, behind a small
// HTTP endpoint so that the site's several processes can share it.
//
// It listens on this machine only, takes JSON only, and needs a token made at
// start-up, so a web page open in a browser cannot send it a query.

import { randomBytes, timingSafeEqual } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { applyMigrations } from "./migrations.mjs";

const MAX_BODY_BYTES = 4 * 1024 * 1024;

/** Big integers travel as text, as they do from the Neon driver. */
function toJson(value) {
  return JSON.stringify(value, (_key, item) =>
    typeof item === "bigint" ? item.toString() : item,
  );
}

function sameText(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("The request is too large."));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    request.on("error", reject);
  });
}

/** The code of the error thrown when another process has the database open. */
export const LOCAL_DATABASE_IN_USE = "LOCAL_DATABASE_IN_USE";

/**
 * The process that holds the lock on a data folder, or null when none does.
 * A lock left behind by a process that has ended does not count.
 */
function lockOwner(lockFile) {
  let pid;
  try {
    pid = Number(readFileSync(lockFile, "utf8"));
  } catch {
    return null;
  }
  if (!Number.isInteger(pid) || pid <= 0 || pid === process.pid) return null;
  try {
    // Signal 0 only asks whether the process is there.
    process.kill(pid, 0);
    return pid;
  } catch (error) {
    // EPERM: it is there, and belongs to another user.
    return error.code === "EPERM" ? pid : null;
  }
}

/**
 * Opens the database in `dataDir`, applies the migrations, loads the seed
 * files the first time, and starts the endpoint.
 *
 * PGlite keeps the database in memory and in the folder, so two processes
 * that open one folder at once can damage it. A lock file beside the folder
 * names the process that has it open, and a second one is refused.
 *
 * @param {{
 *   dataDir: string;
 *   migrationsDir: string;
 *   seedFiles?: string[];
 *   infoFile?: string;
 *   port?: number;
 *   log?: (line: string) => void;
 * }} options
 */
export async function startLocalDatabase({
  dataDir,
  migrationsDir,
  seedFiles = [],
  infoFile,
  port = 0,
  log = console.log,
}) {
  const lockFile = `${dataDir}.lock`;
  const owner = lockOwner(lockFile);
  if (owner !== null) {
    throw Object.assign(
      new Error(
        `The local database in ${dataDir} is already open in another process (${owner}), most likely another \`npm run dev\`. Use that one, or stop it first. If nothing is running, delete ${lockFile}.`,
      ),
      { code: LOCAL_DATABASE_IN_USE },
    );
  }

  const isNew = !existsSync(join(dataDir, "PG_VERSION"));
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(lockFile, String(process.pid));

  const pg = new PGlite(dataDir);
  await pg.waitReady;

  const db = {
    exec: async (text) => {
      await pg.exec(text);
    },
    query: async (text, params) => (await pg.query(text, params)).rows,
  };

  await applyMigrations(db, migrationsDir, log);
  if (isNew) {
    for (const file of seedFiles) await pg.exec(readFileSync(file, "utf8"));
    if (seedFiles.length > 0) log("Loaded the sample rows.");
  }

  const token = randomBytes(24).toString("hex");

  const server = createServer(async (request, response) => {
    const reply = (status, body) => {
      response.writeHead(status, { "content-type": "application/json" });
      response.end(toJson(body));
    };

    const isJson = (request.headers["content-type"] ?? "")
      .toLowerCase()
      .startsWith("application/json");
    if (request.method !== "POST" || request.url !== "/query" || !isJson) {
      reply(404, { error: "Not found." });
      return;
    }
    const given = request.headers.authorization ?? "";
    if (!sameText(given, `Bearer ${token}`)) {
      reply(401, { error: "Not allowed." });
      return;
    }

    try {
      const { text, params, script } = JSON.parse(await readBody(request));
      if (typeof text !== "string") {
        reply(400, { error: "A query needs text." });
        return;
      }
      // A script is SQL with several statements and no parameters, such as a
      // migration file.
      if (script === true) {
        await db.exec(text);
        reply(200, { rows: [] });
        return;
      }
      reply(200, { rows: await db.query(text, params ?? []) });
    } catch (error) {
      reply(400, { error: error.message, code: error.code });
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolve);
  });
  const url = `http://127.0.0.1:${server.address().port}`;

  // Lets `npm run admin:create` and the other scripts find the database while
  // it is running. Only this user can read the file.
  if (infoFile) {
    mkdirSync(dirname(infoFile), { recursive: true });
    writeFileSync(infoFile, JSON.stringify({ url, token }), { mode: 0o600 });
  }

  return {
    url,
    token,
    db,
    async close() {
      if (infoFile) rmSync(infoFile, { force: true });
      await new Promise((resolve) => server.close(resolve));
      await pg.close();
      rmSync(lockFile, { force: true });
    },
  };
}

/**
 * A connection to a local database that is already running, for scripts.
 *
 * @param {{ url: string; token: string }} info
 */
export function connectLocal({ url, token }) {
  async function send(body) {
    const response = await fetch(`${url}/query`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: toJson(body),
    });
    const reply = await response.json();
    if (!response.ok) {
      throw Object.assign(new Error(reply.error ?? "The query failed."), {
        code: reply.code,
      });
    }
    return reply.rows;
  }
  return {
    exec: async (text) => {
      await send({ text, script: true });
    },
    query: (text, params = []) => send({ text, params }),
  };
}
