// The database client. Only src/lib/data/ uses it.

import { request } from "node:http";
import { neon } from "@neondatabase/serverless";
import type { Sql } from "./data/sql";
import { hasLocalDatabase } from "./env";

let client: Sql | undefined;

/** An error from the database, with its Postgres error code when it has one. */
export class DatabaseError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = "DatabaseError";
    this.code = code;
  }
}

/** The Postgres code for a value that must be unique and is already taken. */
export const UNIQUE_VIOLATION = "23505";
/** The Postgres code for a row that other rows still point at. */
export const FOREIGN_KEY_VIOLATION = "23503";

/** The Postgres error code of a failed query, if it has one. */
export function errorCode(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" ? code : undefined;
}

function post(url: URL, token: string, body: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const call = request(
      url,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "content-length": Buffer.byteLength(body),
          authorization: `Bearer ${token}`,
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk: Buffer) => chunks.push(chunk));
        response.on("end", () =>
          resolve(Buffer.concat(chunks).toString("utf8")),
        );
        response.on("error", reject);
      },
    );
    call.on("error", reject);
    call.end(body);
  });
}

/**
 * The local database that `npm run dev` starts (spec section 15.6). It speaks
 * JSON over HTTP on this machine. Each ${value} becomes a numbered parameter,
 * as with the Neon driver.
 */
function localSql(base: string, token: string): Sql {
  const url = new URL("/query", base);
  return async (strings, ...values) => {
    const text = strings.reduce(
      (query, part, index) =>
        query + part + (index < values.length ? `$${index + 1}` : ""),
      "",
    );
    const reply = JSON.parse(
      await post(url, token, JSON.stringify({ text, params: values })),
    ) as { rows?: Record<string, unknown>[]; error?: string; code?: string };
    if (!reply.rows) {
      throw new DatabaseError(reply.error ?? "The query failed.", reply.code);
    }
    return reply.rows;
  };
}

/**
 * A query function for the pooled connection in DATABASE_URL, or for the local
 * database when that is not set. Values placed in a query with ${...} are sent
 * as parameters, never joined into the SQL.
 */
export function getSql(): Sql {
  if (!client) {
    const url = process.env.DATABASE_URL?.trim();
    if (url) {
      const query = neon(url);
      client = (strings, ...values) =>
        query(strings, ...values) as Promise<Record<string, unknown>[]>;
    } else if (hasLocalDatabase()) {
      client = localSql(
        process.env.LOCAL_DATABASE_URL!.trim(),
        process.env.LOCAL_DATABASE_TOKEN!.trim(),
      );
    } else {
      throw new Error("DATABASE_URL is not set.");
    }
  }
  return client;
}
