// Sign-in for the admin dashboard (spec section 15.3). The browser holds a
// random token in a cookie that scripts cannot read. The database holds only a
// hash of it. Every admin page and every Server Action calls requireAdmin()
// before it reads or changes anything.

import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import type { AdminUser } from "@/lib/data/admin";
import { LOGIN_PATH, SESSION_COOKIE, SESSION_COOKIE_PATH } from "./cookie";
import { UNUSABLE_HASH, verifyPassword } from "./password";
import { adminStore, hasDatabase } from "./store";

const COOKIE_NAME = SESSION_COOKIE;
const COOKIE_PATH = SESSION_COOKIE_PATH;
const SESSION_DAYS = 7;

const LOCK_MINUTES = 15;
const MAX_FAILURES_PER_EMAIL = 5;
const MAX_FAILURES_PER_NETWORK = 20;

export { LOGIN_PATH };

const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

async function sessionToken(): Promise<string | null> {
  return (await cookies()).get(COOKIE_NAME)?.value ?? null;
}

/** The network address a request came from, for slowing down guessing. */
async function clientAddress(): Promise<string> {
  const forwarded = (await headers()).get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

/**
 * The officer who is signed in, or null. Worked out once for each request,
 * however many parts of the page ask.
 */
export const currentAdmin = cache(async (): Promise<AdminUser | null> => {
  // This comes first, whatever else is true. It makes every admin page be
  // worked out for the request in hand and never ahead of time, not at build
  // and not when a link to it is prefetched, so no admin page can be stored
  // and served to someone else.
  await connection();
  const token = await sessionToken();
  if (!token || !hasDatabase()) return null;
  return adminStore().findSession(hashToken(token));
});

/** The officer who is signed in. Anyone else is sent to the sign-in page. */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await currentAdmin();
  if (!admin) redirect(LOGIN_PATH);
  return admin;
}

/** The hash of this browser's session token, to keep it when others are ended. */
export async function currentSessionHash(): Promise<string> {
  const token = await sessionToken();
  return token ? hashToken(token) : "";
}

export type SignInResult = "ok" | "wrong" | "locked" | "no-database";

/**
 * Checks an email address or username and a password, and starts a session
 * when they match. A wrong password and an unknown name give the same answer
 * and take the same time, so neither says whether an account exists.
 */
export async function signIn(
  identifier: string,
  password: string,
): Promise<SignInResult> {
  if (!hasDatabase()) return "no-database";

  const store = adminStore();
  const typed = identifier.trim().toLowerCase();
  const ip = await clientAddress();

  // Failed attempts are counted against the account, whichever of its two
  // names was typed, so that switching between them earns no extra guesses.
  const user = await store.findUserForSignIn(typed);
  const counted = user ? user.email.toLowerCase() : typed;

  const failures = await store.recentFailures(counted, ip, LOCK_MINUTES);
  if (
    failures.byEmail >= MAX_FAILURES_PER_EMAIL ||
    failures.byIp >= MAX_FAILURES_PER_NETWORK
  ) {
    return "locked";
  }

  const matches = await verifyPassword(
    password,
    user?.passwordHash ?? UNUSABLE_HASH,
  );
  const ok = Boolean(user && user.isActive && matches);
  await store.recordAttempt(counted, ip, ok);
  if (!ok || !user) return "wrong";

  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await store.createSession(hashToken(token), user.id, expiresAt);
  await store.tidy();

  // Sent over HTTPS only, except on this machine, where there is no HTTPS.
  const host = (await headers()).get("host") ?? "";
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);

  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: !isLocal,
    sameSite: "lax",
    path: COOKIE_PATH,
    expires: expiresAt,
  });
  return "ok";
}

/** Ends this browser's session. */
export async function signOut() {
  const token = await sessionToken();
  if (token && hasDatabase()) {
    await adminStore().deleteSession(hashToken(token));
  }
  (await cookies()).delete({ name: COOKIE_NAME, path: COOKIE_PATH });
}
