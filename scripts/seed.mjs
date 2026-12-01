// Loads the sample notices and downloads in db/seed.sql into the database.
// Run it with `npm run db:seed -- --yes`.
//
// Sample rows are for testing a real database. They must all be gone before
// launch, so the script will not run without --yes.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { connect } from "./lib/connect.mjs";

if (!process.argv.includes("--yes")) {
  console.error(
    "This adds sample rows to the database named in .env.local.\n" +
      "They must be deleted again before launch.\n" +
      "To go ahead, run: npm run db:seed -- --yes",
  );
  process.exit(1);
}

const seed = readFileSync(
  fileURLToPath(new URL("../db/seed.sql", import.meta.url)),
  "utf8",
);

const { db, host, close } = await connect();
try {
  console.log(`Database: ${host}`);
  await db.exec(seed);
  console.log(
    "Sample rows loaded. Rows that were already there were left alone.",
  );
} catch (error) {
  console.error(`Seeding failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await close();
}
