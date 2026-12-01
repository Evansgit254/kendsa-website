import { describe, expect, it } from "vitest";
import { cleanQuery, isSearchable, MAX_QUERY_LENGTH } from "@/lib/search";

describe("cleanQuery", () => {
  it("trims and closes up white space", () => {
    expect(cleanQuery("  call   for\tabstracts \n")).toBe("call for abstracts");
  });

  it("treats a missing query as empty", () => {
    expect(cleanQuery(undefined)).toBe("");
    expect(cleanQuery("   ")).toBe("");
  });

  it("takes the first value when the query is repeated", () => {
    expect(cleanQuery(["first", "second"])).toBe("first");
  });

  it("limits the length to 80 characters", () => {
    expect(cleanQuery("a".repeat(200))).toHaveLength(MAX_QUERY_LENGTH);
  });

  it("leaves quotes, percent signs and SQL words as plain text", () => {
    const query = `100% "nutrition"; DROP TABLE notices --`;
    expect(cleanQuery(query)).toBe(query);
  });
});

describe("isSearchable", () => {
  it("needs at least two characters", () => {
    expect(isSearchable("")).toBe(false);
    expect(isSearchable("a")).toBe(false);
    expect(isSearchable("ab")).toBe(true);
  });
});
