import { describe, expect, it } from "vitest";
import { about } from "@/content/about";
import { leadList } from "@/lib/lead-list";

describe("leadList", () => {
  it("reads an opening line and a list of titled entries", () => {
    const body = `We wanted a catalyst to:

- **Unify the Tribe:** Breaking silos.
- **Ignite Ambition:** Turning students into innovators.`;
    expect(leadList(body)).toEqual({
      lead: "We wanted a catalyst to:",
      items: [
        { title: "Unify the Tribe", text: "Breaking silos." },
        {
          title: "Ignite Ambition",
          text: "Turning students into innovators.",
        },
      ],
    });
  });

  it("takes the colon inside or outside the bold title, or none", () => {
    const items = leadList(
      "- **One**: first\n- **Two** second\n* **Three:** third",
    )?.items;
    expect(items?.map((item) => item.title)).toEqual(["One", "Two", "Three"]);
    expect(items?.map((item) => item.text)).toEqual([
      "first",
      "second",
      "third",
    ]);
  });

  it("leaves any other body as running text", () => {
    expect(leadList("Just a paragraph.")).toBeNull();
    expect(leadList("- a plain entry\n- another")).toBeNull();
    expect(leadList("- **Only one:** entry")).toBeNull();
    expect(leadList("## A heading\n\n- **One:** a\n- **Two:** b")).toBeNull();
    expect(
      leadList("- **One:** a\n- **Two:** b\n\nA closing paragraph."),
    ).toBeNull();
  });

  it("reads the client's own reasons on About Us", () => {
    const why = about.sections.find((section) => section.id === "why");
    expect(leadList(why?.body ?? "")?.items.map((item) => item.title)).toEqual([
      "Unify the Tribe",
      "Ignite Ambition",
      "Amplify the Voice",
    ]);
  });
});
