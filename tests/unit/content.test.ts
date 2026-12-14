import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { buildNavigation } from "@/content/navigation";
import { checkContent } from "@/content/schema";
import { contentKeys } from "@/content/types";

const { home, services, site } = defaultContent;
const { footer, mainNav, quickLinks } = buildNavigation(defaultContent);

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

  it("has at most three trust cards and featured links, and four values", () => {
    expect(home.trust.cards.length).toBeLessThanOrEqual(3);
    expect(home.featured?.items.length ?? 0).toBeLessThanOrEqual(3);
    expect(home.values.cards.length).toBeLessThanOrEqual(4);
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

// The home page, the footer and the menu link to parts of pages by name. A
// link to a part that is not there lands at the top of the page instead.
describe("links to parts of pages", () => {
  const anchors = (page: string) =>
    [
      home.hero.primary,
      home.hero.secondary,
      ...home.trust.cards.map((card) => card.link),
      ...(home.featured?.items.flatMap((item) => item.links) ?? []),
      home.values.link,
      ...(footer.cta ? [footer.cta] : []),
      ...footer.featuredLinks,
      ...footer.columns[1].links,
    ]
      .map((link) => link.href)
      .filter((href) => href.startsWith(`${page}#`))
      .map((href) => href.slice(page.length + 1));

  it("finds every service it links to", () => {
    const slugs = services.map((service) => service.slug);
    for (const anchor of anchors("/services")) {
      expect(slugs, `/services#${anchor}`).toContain(anchor);
    }
  });

  it("finds every section of About Us it links to", () => {
    // The sections written as text, and the blocks with an address of their
    // own (spec section 6.2).
    const ids = [
      ...defaultContent.about.sections.map((section) => section.id),
      "history",
      "committees",
      "partners",
      "sponsors",
      "officials",
      "past-leadership",
    ];
    for (const anchor of anchors("/about")) {
      expect(ids, `/about#${anchor}`).toContain(anchor);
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

// The dashboard checks every save against the schema (spec section 15.4), so
// the content the site starts with has to pass it too.
describe("built-in content", () => {
  for (const key of contentKeys) {
    it(`"${key}" fits its schema`, () => {
      const result = checkContent(key, defaultContent[key]);
      expect(result.ok ? {} : result.errors).toEqual({});
    });

    it(`"${key}" is unchanged by the check, apart from empty fields`, () => {
      const cleaned = checkContent(key, defaultContent[key]).value;
      expect(cleaned).toMatchObject(
        JSON.parse(JSON.stringify(defaultContent[key])),
      );
    });
  }
});
