// Opens the direct database connection that migrations and seeding use.
// It reads DATABASE_URL_UNPOOLED, which the npm scripts load from .env.local.
// The connection string is never printed: only the host name is, so that it
// is clear which database is about to change.

import { Client } from "@neondatabase/serverless";

export async function connect() {
  const url = process.env.DATABASE_URL_UNPOOLED?.trim();
  if (!url) {
    throw new Error(
      "DATABASE_URL_UNPOOLED is not set. Put the direct connection string in .env.local (see .env.example).",
    );
  }

  const client = new Client({ connectionString: url });
  await client.connect();

  return {
    host: new URL(url).hostname,
    db: {
      exec: async (text) => {
        await client.query(text);
      },
      query: async (text, params) => (await client.query(text, params)).rows,
    },
    close: () => client.end(),
  };
}
