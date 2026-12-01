// The database client. Only src/lib/data/ uses it.

import { neon } from "@neondatabase/serverless";
import type { Sql } from "./data/sql";

let client: Sql | undefined;

/**
 * A query function for the pooled connection in DATABASE_URL. Values placed in
 * a query with ${...} are sent as parameters, never joined into the SQL.
 */
export function getSql(): Sql {
  if (!client) {
    const url = process.env.DATABASE_URL?.trim();
    if (!url) throw new Error("DATABASE_URL is not set.");
    const query = neon(url);
    client = (strings, ...values) =>
      query(strings, ...values) as Promise<Record<string, unknown>[]>;
  }
  return client;
}
