import { describe, expect, it } from "vitest";
import {
  isCurrentPage,
  isInSection,
  isMenu,
  linkKind,
  menuHoldsCurrent,
  pathOf,
} from "@/lib/nav";

describe("pathOf", () => {
  it("drops the query, hash and trailing slash", () => {
    expect(pathOf("/about#history")).toBe("/about");
    expect(pathOf("/search?q=food")).toBe("/search");
    expect(pathOf("/news/")).toBe("/news");
    expect(pathOf("/")).toBe("/");
  });

  it("returns null for anything that is not a path on this site", () => {
    expect(pathOf("https://example.org/about")).toBeNull();
    expect(pathOf("//example.org")).toBeNull();
    expect(pathOf("mailto:someone@example.org")).toBeNull();
    expect(pathOf("tel:+254700000000")).toBeNull();
  });
});

describe("isCurrentPage", () => {
  it("matches the page itself", () => {
    expect(isCurrentPage("/about", "/about")).toBe(true);
    expect(isCurrentPage("/", "/")).toBe(true);
  });

  it("does not match a page under it, or another page", () => {
    expect(isCurrentPage("/news", "/news/some-notice")).toBe(false);
    expect(isCurrentPage("/", "/about")).toBe(false);
  });

  it("never matches a link to a part of a page", () => {
    expect(isCurrentPage("/about#history", "/about")).toBe(false);
  });
});

describe("isInSection", () => {
  it("matches the page and the pages under it", () => {
    expect(isInSection("/news", "/news")).toBe(true);
    expect(isInSection("/news", "/news/some-notice")).toBe(true);
    expect(isInSection("/news", "/news/page/2")).toBe(true);
  });

  it("does not match a page that only starts with the same letters", () => {
    expect(isInSection("/news", "/newsletter")).toBe(false);
  });

  it("matches the home page only on the home page", () => {
    expect(isInSection("/", "/")).toBe(true);
    expect(isInSection("/", "/about")).toBe(false);
  });

  it("matches a link to a part of the page", () => {
    expect(isInSection("/services#training", "/services")).toBe(true);
  });
});

describe("menus", () => {
  const menu = {
    label: "About Us",
    children: [
      { label: "Who We Are", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  };

  it("tells a menu from a link", () => {
    expect(isMenu(menu)).toBe(true);
    expect(isMenu({ label: "Home", href: "/" })).toBe(false);
  });

  it("knows when one of its links is the current page", () => {
    expect(menuHoldsCurrent(menu, "/contact")).toBe(true);
    expect(menuHoldsCurrent(menu, "/downloads")).toBe(false);
  });
});

describe("linkKind", () => {
  it("sorts links into internal, external and contact", () => {
    expect(linkKind("/about")).toBe("internal");
    expect(linkKind("#top")).toBe("internal");
    expect(linkKind("https://www.instagram.com/kendsa/")).toBe("external");
    expect(linkKind("mailto:someone@example.org")).toBe("contact");
    expect(linkKind("tel:+254700000000")).toBe("contact");
  });
});
