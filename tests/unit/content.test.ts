import { describe, expect, it } from "vitest";
import { home } from "@/content/home";
import { footer, mainNav, quickLinks } from "@/content/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site";

// The limits the layout is designed for (spec sections 5 to 7).
describe("content limits", () => {
  it("has one or two phone numbers", () => {
    expect(site.phones.length).toBeGreaterThanOrEqual(1);
    expect(site.phones.length).toBeLessThanOrEqual(2);
  });

  it("has at most four quick links", () => {
    expect(quickLinks.length).toBeLessThanOrEqual(4);
  });

  it("keeps the footer lists within their limits", () => {
    expect(footer.featuredLinks.length).toBeLessThanOrEqual(3);
    expect(footer.columns[0].links.length).toBeLessThanOrEqual(8);
    expect(footer.columns[1].links.length).toBeLessThanOrEqual(3);
  });

  it("has at most three trust cards, featured links and values", () => {
    expect(home.trust.cards.length).toBeLessThanOrEqual(3);
    expect(home.featured?.items.length ?? 0).toBeLessThanOrEqual(3);
    expect(home.values.cards.length).toBeLessThanOrEqual(3);
  });
});

describe("services", () => {
  it("have unique, lowercase, hyphenated slugs", () => {
    const slugs = services.map((service) => service.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });
});

describe("navigation", () => {
  it("gives every link a label and an address", () => {
    const links = mainNav.flatMap((item) =>
      "children" in item ? item.children : [item],
    );
    for (const link of links) {
      expect(link.label).not.toBe("");
      expect(link.href).toMatch(/^(\/|https?:\/\/|mailto:|tel:)/);
    }
  });
});
