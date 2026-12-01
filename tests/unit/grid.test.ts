import { describe, expect, it } from "vitest";
import { serviceGridColumns } from "@/lib/grid";

describe("serviceGridColumns", () => {
  it("uses four columns for seven or eight services", () => {
    expect(serviceGridColumns(8)).toBe(4);
    expect(serviceGridColumns(7)).toBe(4);
    expect(serviceGridColumns(4)).toBe(4);
  });

  it("uses three columns for five or six, as the spec asks, and for three", () => {
    expect(serviceGridColumns(6)).toBe(3);
    expect(serviceGridColumns(5)).toBe(3);
    expect(serviceGridColumns(3)).toBe(3);
  });

  it("uses two columns for one or two", () => {
    expect(serviceGridColumns(2)).toBe(2);
    expect(serviceGridColumns(1)).toBe(2);
  });
});
