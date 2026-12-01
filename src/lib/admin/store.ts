import "server-only";
import { createAdminStore, type AdminStore } from "@/lib/data/admin";
import { getSql } from "@/lib/db";
import { hasDatabase } from "@/lib/env";

export { hasDatabase };

/**
 * The admin dashboard's reads and writes. It needs a database: check
 * hasDatabase() first where there may be none.
 */
export function adminStore(): AdminStore {
  return createAdminStore(getSql());
}
