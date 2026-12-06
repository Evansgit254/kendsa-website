import { describe, expect, it } from "vitest";
import {
  sampleDownloadCategories,
  sampleDownloads,
  sampleNotices,
} from "../../db/sample-data";
import { createMemorySource } from "@/lib/data/memory";

const now = () => new Date("2026-12-05T12:00:00+03:00");
const source = createMemorySource(
  {
    notices: sampleNotices,
    downloadCategories: sampleDownloadCategories,
    downloads: sampleDownloads,
  },
  now,
);

describe("sample data", () => {
  it("marks every row that is not from the client as a sample", () => {
    const real = [
      "conference-theme-2027",
      "call-for-abstracts-2027",
      "conference-registration-2027",
    ];
    for (const row of sampleNotices) {
      if (!real.includes(row.slug))
        expect(row.title).toMatch(/^Sample notice:/);
    }
    for (const row of sampleDownloads) {
      expect(row.title).toMatch(/^Sample document:/);
    }
    for (const row of sampleDownloadCategories) {
      expect(row.name).toMatch(/^Sample /);
    }
  });

  it("never uses the reserved slug", () => {
    expect(sampleNotices.map((row) => row.slug)).not.toContain("page");
  });
});

describe("notices from the sample data", () => {
  it("lists the registration details first, then the call for abstracts, then the theme", async () => {
    const latest = await source.latestNotices(3);
    expect(latest.map((notice) => notice.slug)).toEqual([
      "conference-registration-2027",
      "call-for-abstracts-2027",
      "conference-theme-2027",
    ]);
  });

  it("never shows an unpublished or future-dated notice", async () => {
    const { items, total } = await source.noticesPage(1, 100);
    const slugs = items.map((notice) => notice.slug);
    expect(total).toBe(14);
    expect(slugs).not.toContain("sample-unpublished-notice");
    expect(slugs).not.toContain("sample-future-notice");
    expect(await source.noticeBySlug("sample-unpublished-notice")).toBeNull();
    expect(await source.noticeBySlug("sample-future-notice")).toBeNull();
  });

  it("shows a dated-ahead notice once its time has come", async () => {
    const later = createMemorySource(
      {
        notices: sampleNotices,
        downloadCategories: [],
        downloads: [],
      },
      () => new Date("2099-06-01T00:00:00Z"),
    );
    expect(await later.noticeBySlug("sample-future-notice")).not.toBeNull();
  });

  it("pages the list ten at a time", async () => {
    const first = await source.noticesPage(1, 10);
    const second = await source.noticesPage(2, 10);
    const third = await source.noticesPage(3, 10);
    expect(first.items).toHaveLength(10);
    expect(second.items).toHaveLength(4);
    expect(third.items).toHaveLength(0);
    expect(second.total).toBe(14);
  });

  it("uses the summary as the excerpt, or the start of the body", async () => {
    const { items } = await source.noticesPage(1, 100);
    const withSummary = items.find(
      (notice) => notice.slug === "sample-office-closure-dates",
    );
    const without = items.find(
      (notice) => notice.slug === "sample-notice-without-a-summary",
    );
    expect(withSummary?.excerpt).toMatch(/^A sample notice with a summary/);
    expect(without?.excerpt).toMatch(/^This is sample text\./);
    expect(without?.excerpt.endsWith("…")).toBe(true);
    expect(without?.excerpt).not.toContain("#");
  });

  it("gives a notice its neighbours in time", async () => {
    const newest = await source.noticeBySlug("conference-registration-2027");
    expect(newest?.next).toBeNull();
    expect(newest?.previous?.slug).toBe("call-for-abstracts-2027");

    const call = await source.noticeBySlug("call-for-abstracts-2027");
    expect(call?.next?.slug).toBe("conference-registration-2027");
    expect(call?.previous?.slug).toBe("conference-theme-2027");

    const theme = await source.noticeBySlug("conference-theme-2027");
    expect(theme?.next?.slug).toBe("call-for-abstracts-2027");
    expect(theme?.previous?.slug).toBe("sample-office-closure-dates");

    const oldest = await source.noticeBySlug("sample-notice-thirteen");
    expect(oldest?.previous).toBeNull();
  });

  it("returns null for an unknown slug", async () => {
    expect(await source.noticeBySlug("no-such-notice")).toBeNull();
  });

  it("lists every visible slug for the sitemap", async () => {
    const slugs = await source.allNoticeSlugs();
    expect(slugs).toHaveLength(14);
    expect(slugs[0].updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });
});

describe("downloads from the sample data", () => {
  it("groups published documents by category, in order", async () => {
    const groups = await source.downloadsByCategory();
    expect(groups.map((group) => group.name)).toEqual([
      "Sample forms",
      "Sample guidelines",
      "Sample reports",
      "Sample templates",
      "Sample policies",
    ]);
    expect(groups[0].files).toHaveLength(3);
  });

  it("leaves out a category with nothing published", async () => {
    const groups = await source.downloadsByCategory();
    const titles = groups.flatMap((group) => group.files.map((f) => f.title));
    expect(titles).not.toContain("Sample document: not published");
  });
});

describe("search over the sample data", () => {
  it("finds a notice by a word in its title, best match first", async () => {
    const results = await source.searchNotices("abstracts");
    expect(results[0].slug).toBe("call-for-abstracts-2027");
  });

  it("needs every word to be found", async () => {
    expect(await source.searchNotices("abstracts zebra")).toEqual([]);
    const both = await source.searchNotices("Kisii theme");
    expect(both.map((r) => r.slug)).toContain("conference-theme-2027");
  });

  it("does not find notices that are hidden", async () => {
    const results = await source.searchNotices("not published");
    expect(results.map((r) => r.slug)).not.toContain(
      "sample-unpublished-notice",
    );
  });

  it("finds documents by title, published only, with their category", async () => {
    const results = await source.searchDownloads("guideline");
    expect(results).toHaveLength(2);
    expect(results[0].category).toBe("Sample guidelines");
    expect(await source.searchDownloads("not published")).toEqual([]);
  });

  it("treats quotes, percent signs and SQL words as plain text", async () => {
    for (const query of [`%`, `'`, `"; DROP TABLE notices; --`, `_`]) {
      await expect(source.searchNotices(query)).resolves.toBeInstanceOf(Array);
      await expect(source.searchDownloads(query)).resolves.toBeInstanceOf(
        Array,
      );
    }
  });
});
