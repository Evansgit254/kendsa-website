// Search engine helpers. Server-side only: they read environment variables by
// name at run time, which does not work in code sent to the browser.

import type { Metadata } from "next";

type Env = Record<string, string | undefined>;

/**
 * The indexing switch (spec section 11.4). Search engines are let in only when
 * ALLOW_INDEXING is exactly "true", which is set on Vercel's Production
 * environment on launch day. Anything else keeps them out.
 */
export function isIndexingAllowed(env: Env = process.env): boolean {
  return env.ALLOW_INDEXING === "true";
}

/**
 * The site's own address, with no trailing slash. NEXT_PUBLIC_SITE_URL wins.
 * Without it, a Vercel deployment uses the project's production address, and
 * everything else uses localhost.
 */
export function getSiteUrl(env: Env = process.env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) return `https://${vercelHost}`;

  return "http://localhost:3000";
}

/** For pages that are never indexed, such as /search and /styleguide. */
export const NO_INDEX: Metadata["robots"] = { index: false, follow: false };

/** The robots instruction every other page inherits from the root layout. */
export function siteRobots(env: Env = process.env): Metadata["robots"] {
  return isIndexingAllowed(env) ? { index: true, follow: true } : NO_INDEX;
}
