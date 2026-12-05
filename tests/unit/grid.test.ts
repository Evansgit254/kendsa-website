import { describe, expect, it } from "vitest";
import {
  hasLeadCard,
  lastCardSpan,
  noticeGridSpans,
  pairedSpans,
  serviceGridColumns,
} from "@/lib/grid";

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

describe("the large first card", () => {
  it("leads the grid from five services up", () => {
    expect(hasLeadCard(8)).toBe(true);
    expect(hasLeadCard(5)).toBe(true);
    expect(hasLeadCard(4)).toBe(false);
    expect(hasLeadCard(1)).toBe(false);
  });

  it("widens the last card so that four columns end in a full row", () => {
    // The large card takes four cells, two columns by two rows.
    expect(lastCardSpan(8).lg).toBe(2);
    expect(lastCardSpan(7).lg).toBe(3);
    expect(lastCardSpan(6).lg).toBe(4);
    expect(lastCardSpan(5).lg).toBe(1);
  });

  it("widens the last card so that two columns end in a full row", () => {
    // The large card takes a row of its own.
    expect(lastCardSpan(8).sm).toBe(2);
    expect(lastCardSpan(7).sm).toBe(1);
    expect(lastCardSpan(6).sm).toBe(2);
    expect(lastCardSpan(5).sm).toBe(1);
  });

  it("leaves a plain grid alone", () => {
    expect(lastCardSpan(4)).toEqual({ sm: 1, lg: 1 });
    expect(lastCardSpan(1)).toEqual({ sm: 1, lg: 1 });
  });
});

describe("pairedSpans", () => {
  it("sets narrow cards in pairs and wide cards alone", () => {
    expect(pairedSpans([true, false, false, false, false, true])).toEqual([
      2, 1, 1, 1, 1, 2,
    ]);
  });

  it("widens a narrow card that has no partner", () => {
    expect(pairedSpans([false, true])).toEqual([2, 2]);
    expect(pairedSpans([false, false, false])).toEqual([1, 1, 2]);
    expect(pairedSpans([true, false, true, false])).toEqual([2, 2, 2, 2]);
  });

  it("handles one card and none", () => {
    expect(pairedSpans([false])).toEqual([2]);
    expect(pairedSpans([])).toEqual([]);
  });
});

describe("noticeGridSpans", () => {
  it("ends three columns in a full row behind a lead card", () => {
    // The lead card and one more fill the first row.
    expect(noticeGridSpans(2, true).last.lg).toBe(1);
    expect(noticeGridSpans(3, true).last.lg).toBe(3);
    expect(noticeGridSpans(4, true).last.lg).toBe(2);
    expect(noticeGridSpans(10, true).last.lg).toBe(2);
  });

  it("ends two columns in a full row behind a lead card", () => {
    // The lead card has a row to itself.
    expect(noticeGridSpans(2, true).last.md).toBe(2);
    expect(noticeGridSpans(3, true).last.md).toBe(1);
    expect(noticeGridSpans(10, true).last.md).toBe(2);
  });

  it("gives a lead card that is the only notice the whole row", () => {
    expect(noticeGridSpans(1, true).lead.lg).toBe(3);
    expect(noticeGridSpans(2, true).lead.lg).toBe(2);
  });

  it("ends a page with no lead card in a full row", () => {
    expect(noticeGridSpans(1, false).last).toEqual({ md: 2, lg: 3 });
    expect(noticeGridSpans(2, false).last).toEqual({ md: 1, lg: 2 });
    expect(noticeGridSpans(3, false).last).toEqual({ md: 2, lg: 1 });
    expect(noticeGridSpans(10, false).last).toEqual({ md: 1, lg: 3 });
  });

  it("handles an empty page", () => {
    expect(noticeGridSpans(0, true).last).toEqual({ md: 1, lg: 1 });
    expect(noticeGridSpans(0, false).last).toEqual({ md: 1, lg: 1 });
  });
});
