// What the environment says about the database. Server-side only.

type Env = Record<string, string | undefined>;

/** True when the connection string of the real database is set. */
function hasRealDatabase(env: Env): boolean {
  return Boolean(env.DATABASE_URL?.trim());
}

/**
 * True when the site should use the local database that `npm run dev` starts
 * (spec section 15.6). The real database always wins.
 */
export function hasLocalDatabase(env: Env = process.env): boolean {
  return (
    !hasRealDatabase(env) &&
    Boolean(env.LOCAL_DATABASE_URL?.trim() && env.LOCAL_DATABASE_TOKEN?.trim())
  );
}

/** True when there is a database to read and write, real or local. */
export function hasDatabase(env: Env = process.env): boolean {
  return hasRealDatabase(env) || hasLocalDatabase(env);
}

/**
 * True when the site is launched but has no database. A launched site must
 * never show sample data (spec section 8.5), so this stops the build. A local
 * database does not count: it holds sample data too.
 *
 * "Launched" means ALLOW_INDEXING is true, which is set on Vercel's Production
 * environment on launch day. Before that, the same environment serves the
 * staging site, which is allowed to run on sample data until the database is
 * added.
 */
export function isLaunchedWithoutDatabase(env: Env = process.env): boolean {
  return env.ALLOW_INDEXING === "true" && !hasRealDatabase(env);
}

export const MISSING_DATABASE_MESSAGE =
  "ALLOW_INDEXING is true but DATABASE_URL is not set. The launched site never shows sample data. Set DATABASE_URL, or unset ALLOW_INDEXING.";
