import { describe, expect, it } from "vitest";
import { hasDatabase, isLaunchedWithoutDatabase } from "@/lib/env";

describe("hasDatabase", () => {
  it("is true only when DATABASE_URL has a value", () => {
    expect(hasDatabase({})).toBe(false);
    expect(hasDatabase({ DATABASE_URL: "" })).toBe(false);
    expect(hasDatabase({ DATABASE_URL: "   " })).toBe(false);
    expect(hasDatabase({ DATABASE_URL: "postgres://example" })).toBe(true);
  });
});

describe("isLaunchedWithoutDatabase", () => {
  it("lets the site run on sample data before launch", () => {
    expect(isLaunchedWithoutDatabase({})).toBe(false);
    expect(isLaunchedWithoutDatabase({ ALLOW_INDEXING: "false" })).toBe(false);
  });

  it("refuses sample data once the site is launched", () => {
    expect(isLaunchedWithoutDatabase({ ALLOW_INDEXING: "true" })).toBe(true);
    expect(
      isLaunchedWithoutDatabase({ ALLOW_INDEXING: "true", DATABASE_URL: "" }),
    ).toBe(true);
  });

  it("is satisfied by a database", () => {
    expect(
      isLaunchedWithoutDatabase({
        ALLOW_INDEXING: "true",
        DATABASE_URL: "postgres://example",
      }),
    ).toBe(false);
  });
});
