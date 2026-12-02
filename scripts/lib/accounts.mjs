// The rules for an admin account's email address and username (spec section
// 15.3). The database enforces the username's form too: see migration 004.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME = /^[a-z0-9][a-z0-9._-]{2,29}$/;

/**
 * Why an email address is not acceptable, or null when it is.
 *
 * @param {string} email
 * @returns {string | null}
 */
export function emailProblem(email) {
  return EMAIL.test(email) ? null : "That is not an email address.";
}

/**
 * Why a username is not acceptable, or null when it is. It has no "@", so
 * that it can never be mistaken for an email address.
 *
 * @param {string} username
 * @returns {string | null}
 */
export function usernameProblem(username) {
  return USERNAME.test(username)
    ? null
    : "A username is 3 to 30 characters: lower-case letters, numbers, dots, hyphens and underscores, starting with a letter or a number.";
}
