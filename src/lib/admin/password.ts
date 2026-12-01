// Password hashing for the admin dashboard (spec section 15.3). The work is
// done in scripts/lib/password.mjs, which the `admin:create` script shares.

export {
  hashPassword,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  passwordProblem,
  UNUSABLE_HASH,
  verifyPassword,
} from "../../../scripts/lib/password.mjs";
