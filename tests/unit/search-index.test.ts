import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { buildPageIndex, indexSource, searchPages } from "@/lib/search-index";

const index = buildPageIndex({
  home: {
    title: "Example Association",
    description: "A students' body.",
    text: "Welcome from the chairperson.",
  },
  pageText: {
    about: "Our mission is to serve. [[TODO: the founding year]]",
  },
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
      description: "Long text about pairing students with seniors.",
      points: ["Meetings every fortnight"],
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

  it("finds a word in the text of a page, not only in its title and summary", () => {
    expect(searchPages("mission", index).map((e) => e.href)).toEqual([
      "/about",
    ]);
    expect(searchPages("chairperson", index).map((e) => e.href)).toEqual(["/"]);
    expect(searchPages("seniors", index).map((e) => e.href)).toEqual([
      "/services#mentoring",
    ]);
    expect(searchPages("fortnight", index).map((e) => e.href)).toEqual([
      "/services#mentoring",
    ]);
  });

  it("puts a match in what is shown before a match in the rest of the text", () => {
    // "students" is in the home page's description, in the Mentoring summary
    // and, further down, in the Mentoring text only.
    const results = searchPages("students", index).map((e) => e.href);
    expect(results).toEqual(["/", "/services#mentoring"]);
    expect(searchPages("serve history", index).map((e) => e.href)).toEqual([
      "/about",
    ]);
  });

  it("never finds a placeholder", () => {
    expect(searchPages("todo", index)).toEqual([]);
    expect(searchPages("founding", index)).toEqual([]);
  });

  it("finds the client's own words in the real content", () => {
    const real = buildPageIndex(indexSource(defaultContent));
    const hrefs = (query: string) =>
      searchPages(query, real).map((entry) => entry.href);
    expect(hrefs("mission")).toContain("/about");
    expect(hrefs("epicentre")).toContain("/about");
    // The history, the roles, the committees and the partners on About Us.
    expect(hrefs("history")).toContain("/about");
    expect(hrefs("millet quest")).toContain("/about");
    expect(hrefs("treasurer")).toContain("/about");
    // An office holder's name, and words from their biography.
    expect(hrefs("Elaine Kagai")).toContain("/about");
    expect(hrefs("Kiplagat")).toContain("/about");
    expect(hrefs("George Omollo")).toContain("/about");
    expect(hrefs("Joan Wawira Muchiri")).toContain("/about");
    expect(hrefs("Chuka University")).toContain("/about");
    expect(hrefs("Ivy Njeri Njoroge")).toContain("/about");
    // An official of 2024/2025, by name and by institution.
    expect(hrefs("Okoth Vivian")).toContain("/about");
    expect(hrefs("Dedan Kimathi")).toContain("/about");
    // Past years' office holders.
    expect(hrefs("Kabarak")).toContain("/about");
    expect(hrefs("Sharon Jepkorir")).toContain("/about");
    expect(hrefs("Njoroge Hilda")).toContain("/about");
    expect(hrefs("TUKNDSA")).toContain("/about");
    // The registration, from the certificate.
    expect(hrefs("SOCA-AKTYOWB")).toContain("/about");
    // A document on an entry in the timeline, by what it is.
    expect(hrefs("universities and colleges")).toContain("/about");
    expect(hrefs("EUNADSA")).toContain("/about");
    expect(hrefs("1,000 days")).toContain("/about");
    expect(hrefs("Hawassa")).toContain("/about");
    expect(hrefs("Makerere")).toContain("/services#partnerships");
    // A partner that came as a logo only is on About Us, and is not one of
    // the partners abroad on What We Do.
    expect(hrefs("Surgipharm")).toContain("/about");
    expect(hrefs("Surgipharm")).not.toContain("/services#partnerships");
    // So is a sponsor, which has a part of its own.
    expect(hrefs("Brookside")).toContain("/about");
    expect(hrefs("Egerton")).toContain("/services#annual-conference");
    expect(hrefs("kendsaofficial@gmail.com")).toContain("/contact");
    expect(hrefs("todo")).toEqual([]);
  });

  it("returns nothing for an empty query", () => {
    expect(searchPages("   ", index)).toEqual([]);
  });
});
