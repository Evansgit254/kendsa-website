// Applies new SQL files in db/migrations/. Run it with `npm run db:migrate`.

import { fileURLToPath } from "node:url";
import { connect } from "./lib/connect.mjs";
import { applyMigrations } from "./lib/migrations.mjs";

const dir = fileURLToPath(new URL("../db/migrations/", import.meta.url));

const { db, host, close } = await connect();
try {
  console.log(`Database: ${host}`);
  const applied = await applyMigrations(db, dir);
  console.log(
    applied.length === 0
      ? "Nothing to apply. The database is up to date."
      : `Done. ${applied.length} migration${applied.length === 1 ? "" : "s"} applied.`,
  );
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await close();
}
