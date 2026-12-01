// Opens the database connection that the scripts use.
//
// With DATABASE_URL_UNPOOLED set (the npm scripts load it from .env.local),
// that is the direct connection to Neon. The connection string is never
// printed: only the host name is, so that it is clear which database is about
// to change.
//
// Without it, the local database is used if it is running, which it is while
// `npm run dev` is (spec section 15.6).

import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Client } from "@neondatabase/serverless";
import { connectLocal } from "./local-db.mjs";

const localInfoFile = fileURLToPath(
  new URL("../../.data/local-db.json", import.meta.url),
);

export async function connect() {
  const url = process.env.DATABASE_URL_UNPOOLED?.trim();

  if (!url) {
    if (existsSync(localInfoFile)) {
      const info = JSON.parse(readFileSync(localInfoFile, "utf8"));
      return {
        host: "the local database on this machine",
        isLocal: true,
        db: connectLocal(info),
        close: async () => {},
      };
    }
    throw new Error(
      "No database to connect to. Put the direct connection string in .env.local as DATABASE_URL_UNPOOLED (see .env.example), or start the local database with `npm run dev`.",
    );
  }

  const client = new Client({ connectionString: url });
  await client.connect();

  return {
    host: new URL(url).hostname,
    isLocal: false,
    db: {
      exec: async (text) => {
        await client.query(text);
      },
      query: async (text, params) => (await client.query(text, params)).rows,
    },
    close: () => client.end(),
  };
}
