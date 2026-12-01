// The limits on a password, in a file with nothing else in it, so that the
// form in the browser can show them without pulling in the hashing code. The
// same limits are in scripts/lib/password.mjs, which enforces them. A unit
// test keeps the two the same.

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 200;
