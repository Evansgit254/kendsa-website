import { describe, expect, it } from "vitest";
import { getSiteUrl, isIndexingAllowed, NO_INDEX, siteRobots } from "@/lib/seo";

describe("isIndexingAllowed", () => {
  it("is off when the variable is missing", () => {
    expect(isIndexingAllowed({})).toBe(false);
  });

  it.each(["", "false", "1", "yes", "TRUE", "True", " true"])(
    "is off for %j",
    (value) => {
      expect(isIndexingAllowed({ ALLOW_INDEXING: value })).toBe(false);
    },
  );

  it("is on only for exactly true", () => {
    expect(isIndexingAllowed({ ALLOW_INDEXING: "true" })).toBe(true);
  });
});

describe("siteRobots", () => {
  it("keeps search engines out before launch", () => {
    expect(siteRobots({})).toEqual(NO_INDEX);
    expect(NO_INDEX).toEqual({ index: false, follow: false });
  });

  it("lets them in after launch", () => {
    expect(siteRobots({ ALLOW_INDEXING: "true" })).toEqual({
      index: true,
      follow: true,
    });
  });
});

describe("getSiteUrl", () => {
  it("uses NEXT_PUBLIC_SITE_URL and drops a trailing slash", () => {
    expect(
      getSiteUrl({
        NEXT_PUBLIC_SITE_URL: "https://example.org/",
        VERCEL_PROJECT_PRODUCTION_URL: "project.vercel.app",
      }),
    ).toBe("https://example.org");
  });

  it("falls back to the Vercel production address", () => {
    expect(
      getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "project.vercel.app" }),
    ).toBe("https://project.vercel.app");
  });

  it("treats an empty value as not set", () => {
    expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "  " })).toBe(
      "http://localhost:3000",
    );
  });

  it("falls back to localhost", () => {
    expect(getSiteUrl({})).toBe("http://localhost:3000");
  });
});
