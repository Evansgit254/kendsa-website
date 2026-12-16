import { describe, expect, it } from "vitest";
import { countdownState } from "@/lib/countdown";

const start = "2027-03-03T00:00:00+03:00";
const end = "2027-03-05T00:00:00+03:00";
const at = (iso: string) => new Date(iso).getTime();

describe("countdownState", () => {
  it("counts down to the start in Nairobi time", () => {
    expect(countdownState(at("2027-03-01T21:30:15+03:00"), start, end)).toEqual(
      {
        phase: "before",
        days: 1,
        hours: 2,
        minutes: 29,
        seconds: 45,
      },
    );
  });

  it("does not depend on the zone the visitor is in", () => {
    // 21:00 UTC on 28 Feb is midnight on 1 Mar in Nairobi.
    expect(
      countdownState(at("2027-02-28T21:00:00Z"), start, end),
    ).toMatchObject({ phase: "before", days: 2, hours: 0 });
  });

  it("says the conference is on from the start until the end of 4 March", () => {
    expect(countdownState(at("2027-03-03T00:00:00+03:00"), start, end)).toEqual(
      {
        phase: "during",
      },
    );
    expect(countdownState(at("2027-03-04T23:59:59+03:00"), start, end)).toEqual(
      {
        phase: "during",
      },
    );
  });

  it("stops once the conference is over", () => {
    expect(countdownState(at("2027-03-05T00:00:00+03:00"), start, end)).toEqual(
      {
        phase: "after",
      },
    );
  });
});
