import { describe, expect, it } from "vitest";
import { emailProblem, usernameProblem } from "../../scripts/lib/accounts.mjs";

describe("usernameProblem", () => {
  it("accepts short lower-case names", () => {
    for (const name of ["admin", "j.wanjiru", "sec-gen", "officer_2", "abc"]) {
      expect(usernameProblem(name), name).toBeNull();
    }
  });

  it("refuses capitals, spaces, an @ sign and names of the wrong length", () => {
    for (const name of [
      "Admin",
      "ad min",
      "admin@example.org",
      "ab",
      ".admin",
      "a".repeat(31),
      "",
    ]) {
      expect(usernameProblem(name), name).not.toBeNull();
    }
  });
});

describe("emailProblem", () => {
  it("tells an email address from anything else", () => {
    expect(emailProblem("officer@example.org")).toBeNull();
    expect(emailProblem("admin")).not.toBeNull();
    expect(emailProblem("a@b")).not.toBeNull();
    expect(emailProblem("a b@example.org")).not.toBeNull();
  });
});
