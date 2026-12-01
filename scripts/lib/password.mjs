// Password hashing for the admin dashboard (spec section 15.3). The site and
// the `admin:create` script both use this file, so a password set by one is
// accepted by the other.
//
// A password is stored as "scrypt$N$r$p$salt$hash", with the salt and hash in
// base64url. The cost settings travel with the hash, so they can be raised
// later without breaking the passwords already stored.

import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 200;

// One of the settings OWASP lists for scrypt: about 32 MB of memory, three
// passes.
const COST = { N: 2 ** 15, r: 8, p: 3 };
const KEY_LENGTH = 64;
const SALT_LENGTH = 16;
const MAX_MEMORY = 128 * 1024 * 1024;

/**
 * @param {string} password
 * @param {Buffer} salt
 * @param {{ N: number; r: number; p: number }} cost
 * @param {number} keyLength
 * @returns {Promise<Buffer>}
 */
function derive(password, salt, cost, keyLength) {
  return new Promise((resolve, reject) => {
    scrypt(
      password.normalize("NFKC"),
      salt,
      keyLength,
      { ...cost, maxmem: MAX_MEMORY },
      (error, key) => (error ? reject(error) : resolve(key)),
    );
  });
}

/**
 * Why a new password is not acceptable, or null when it is.
 *
 * @param {string} password
 * @returns {string | null}
 */
export function passwordProblem(password) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return `Use at most ${MAX_PASSWORD_LENGTH} characters.`;
  }
  return null;
}

/**
 * @param {string} password
 * @returns {Promise<string>}
 */
export async function hashPassword(password) {
  const salt = randomBytes(SALT_LENGTH);
  const key = await derive(password, salt, COST, KEY_LENGTH);
  return [
    "scrypt",
    COST.N,
    COST.r,
    COST.p,
    salt.toString("base64url"),
    key.toString("base64url"),
  ].join("$");
}

/**
 * True when the password matches the stored hash. A stored value that cannot
 * be read counts as no match.
 *
 * @param {string} password
 * @param {string} stored
 * @returns {Promise<boolean>}
 */
export async function verifyPassword(password, stored) {
  const [scheme, n, r, p, saltText, keyText] = stored.split("$");
  if (scheme !== "scrypt" || !saltText || !keyText) return false;

  const cost = { N: Number(n), r: Number(r), p: Number(p) };
  if (
    !Number.isInteger(cost.N) ||
    !Number.isInteger(cost.r) ||
    !Number.isInteger(cost.p) ||
    cost.N < 2 ** 14 ||
    cost.N > 2 ** 20
  ) {
    return false;
  }

  const expected = Buffer.from(keyText, "base64url");
  if (expected.length < 32 || password.length > MAX_PASSWORD_LENGTH) {
    return false;
  }
  try {
    const actual = await derive(
      password,
      Buffer.from(saltText, "base64url"),
      cost,
      expected.length,
    );
    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

/**
 * A hash that no password matches. Checking against it takes as long as a
 * real check, so a sign-in for an address with no account takes as long as
 * one with a wrong password.
 */
export const UNUSABLE_HASH = [
  "scrypt",
  COST.N,
  COST.r,
  COST.p,
  Buffer.alloc(SALT_LENGTH).toString("base64url"),
  Buffer.alloc(KEY_LENGTH).toString("base64url"),
].join("$");
