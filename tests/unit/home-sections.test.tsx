import { describe, expect, it } from "vitest";
import { Callout } from "@/components/home/callout";
import { FeaturedLinks } from "@/components/home/featured-links";
import { LatestNoticesList } from "@/components/home/latest-notices";
import { ServicesGrid } from "@/components/home/services-grid";
import { TrustCards } from "@/components/home/trust-cards";

// A section with nothing to show renders nothing at all, so it leaves no gap
// on the page (spec section 6.1).
describe("home page sections with no content", () => {
  it("hides the callout when it is null", () => {
    expect(Callout({ callout: null })).toBeNull();
  });

  it("hides the featured links when they are null or empty", () => {
    expect(FeaturedLinks({ featured: null })).toBeNull();
    expect(FeaturedLinks({ featured: { heading: "x", items: [] } })).toBeNull();
  });

  it("hides the latest notices when there are none", () => {
    expect(LatestNoticesList({ heading: "x", notices: [] })).toBeNull();
  });

  it("hides the services grid and the trust cards when they are empty", () => {
    expect(ServicesGrid({ heading: "x", services: [] })).toBeNull();
    expect(TrustCards({ trust: { heading: "x", cards: [] } })).toBeNull();
  });
});

describe("home page sections with content", () => {
  it("shows the callout when it has content", () => {
    const callout = {
      heading: "Heading",
      text: "Text",
      link: { label: "Read", href: "/news" },
    };
    expect(Callout({ callout })).not.toBeNull();
  });
});
