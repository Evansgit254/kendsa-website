// The sign-in of the officer in the throwaway database that the end-to-end
// tests run against. It exists nowhere else: playwright.config.ts asks the
// local database to make this account when it starts.
export const testOfficer = {
  email: "officer@example.org",
  username: "officer",
  password: "a throwaway test password",
  name: "Test Officer",
};
