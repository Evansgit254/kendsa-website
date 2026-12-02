import { defineConfig, devices } from "@playwright/test";
import { testOfficer } from "./tests/e2e/officer";

// The tests run against a production build on its own port, so they do not
// collide with `npm run dev` on port 3000. The build has a throwaway local
// database behind it (spec section 15.6), with the sample rows and one
// officer's account, so that the admin dashboard can be tested too.
const port = 3100;
const baseURL = `http://localhost:${port}`;

const adminTests = /admin\.spec\.ts$/;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // A few browsers at a time. The default, half the processor's cores, is more
  // than a laptop with other work open can spare.
  workers: process.env.CI ? 2 : 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      testIgnore: adminTests,
    },
    // The admin tests change notices and page content, so they run after
    // every test of the public site has finished.
    {
      name: "admin",
      use: { ...devices["Desktop Chrome"] },
      testMatch: adminTests,
      dependencies: ["chromium"],
    },
  ],
  webServer: {
    command: `node scripts/with-local-db.mjs --fresh -- sh -c "npm run build && npm run start -- --port ${port}"`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 240_000,
    env: {
      // Tests describe the site before launch, whatever .env.local says, and
      // never touch a real database.
      ALLOW_INDEXING: "",
      DATABASE_URL: "",
      DATABASE_URL_UNPOOLED: "",
      NEXT_PUBLIC_SITE_URL: baseURL,
      NEXT_TELEMETRY_DISABLED: "1",
      LOCAL_ADMIN_EMAIL: testOfficer.email,
      LOCAL_ADMIN_USERNAME: testOfficer.username,
      LOCAL_ADMIN_PASSWORD: testOfficer.password,
      LOCAL_ADMIN_NAME: testOfficer.name,
    },
  },
});
