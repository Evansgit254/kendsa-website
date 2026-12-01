import { describe, expect, it } from "vitest";
import {
  noticesPageHref,
  pageCount,
  paginationItems,
  parsePageParam,
} from "@/lib/pagination";

describe("pageCount", () => {
  it("rounds up", () => {
    expect(pageCount(10, 10)).toBe(1);
    expect(pageCount(11, 10)).toBe(2);
    expect(pageCount(35, 10)).toBe(4);
  });

  it("gives an empty list one page", () => {
    expect(pageCount(0, 10)).toBe(1);
  });
});

describe("parsePageParam", () => {
  it("reads plain whole numbers from 1 up", () => {
    expect(parsePageParam("1")).toBe(1);
    expect(parsePageParam("27")).toBe(27);
  });

  it.each(["0", "-1", "02", "2.0", "two", "", " 2", "1e3", "9999999"])(
    "rejects %j",
    (value) => {
      expect(parsePageParam(value)).toBeNull();
    },
  );
});

describe("paginationItems", () => {
  it("lists every page when there are few", () => {
    expect(paginationItems(1, 1)).toEqual([1]);
    expect(paginationItems(2, 3)).toEqual([1, 2, 3]);
    expect(paginationItems(1, 4)).toEqual([1, 2, 3, 4]);
  });

  it("collapses long runs into gaps", () => {
    expect(paginationItems(5, 12)).toEqual([1, "gap", 4, 5, 6, "gap", 12]);
    expect(paginationItems(1, 12)).toEqual([1, 2, "gap", 12]);
    expect(paginationItems(12, 12)).toEqual([1, "gap", 11, 12]);
  });

  it("shows a single hidden page instead of a gap", () => {
    expect(paginationItems(3, 12)).toEqual([1, 2, 3, 4, "gap", 12]);
    expect(paginationItems(4, 12)).toEqual([1, 2, 3, 4, 5, "gap", 12]);
    expect(paginationItems(10, 12)).toEqual([1, "gap", 9, 10, 11, 12]);
  });
});

describe("noticesPageHref", () => {
  it("uses the list itself for page 1", () => {
    expect(noticesPageHref(1)).toBe("/news");
    expect(noticesPageHref(2)).toBe("/news/page/2");
  });
});
