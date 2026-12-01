import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { buildPageIndex, indexSource, searchPages } from "@/lib/search-index";

const index = buildPageIndex({
  home: { title: "Example Association", description: "A students' body." },
  pages: {
    about: { title: "About Us", description: "Who we are and our history." },
    news: {
      title: "News & Notices",
      description: "News from the association.",
    },
    downloads: { title: "Downloads", description: "Documents and forms." },
    search: { title: "Search", description: "Search the site." },
  },
  services: [
    {
      slug: "mentoring",
      title: "Mentoring",
      summary: "Guidance for new students.",
      description: "Long text that is not searched.",
    },
  ],
});

describe("buildPageIndex", () => {
  it("lists the home page, each page it knows, and each service", () => {
    expect(index.map((entry) => entry.href)).toEqual([
      "/",
      "/about",
      "/news",
      "/downloads",
      "/services#mentoring",
    ]);
  });

  it("leaves the search page out", () => {
    expect(index.some((entry) => entry.href === "/search")).toBe(false);
  });

  it("builds from the real content without failing", () => {
    const real = buildPageIndex(indexSource(defaultContent));
    expect(real[0].href).toBe("/");
    expect(real.map((entry) => entry.href)).toContain("/contact");
  });
});

describe("searchPages", () => {
  it("matches in the title or the description, whatever the case", () => {
    expect(searchPages("DOWNLOADS", index).map((e) => e.href)).toEqual([
      "/downloads",
    ]);
    expect(searchPages("history", index).map((e) => e.href)).toEqual([
      "/about",
    ]);
    expect(searchPages("guidance", index).map((e) => e.href)).toEqual([
      "/services#mentoring",
    ]);
  });

  it("needs every word to be found", () => {
    expect(searchPages("documents forms", index)).toHaveLength(1);
    expect(searchPages("documents zebra", index)).toEqual([]);
  });

  it("puts a title match before a description match", () => {
    const results = searchPages("news", index);
    expect(results[0].href).toBe("/news");
  });

  it("does not search a service's long description", () => {
    expect(searchPages("searched", index)).toEqual([]);
  });

  it("returns nothing for an empty query", () => {
    expect(searchPages("   ", index)).toEqual([]);
  });
});
