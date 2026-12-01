import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  analyticsId,
  getSiteUrl,
  isIndexingAllowed,
  isPlaceholder,
  NO_INDEX,
  pageMetadata,
  realText,
  siteRobots,
} from "@/lib/seo";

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

describe("absoluteUrl", () => {
  const env = { NEXT_PUBLIC_SITE_URL: "https://example.org" };

  it("joins the site address and a path", () => {
    expect(absoluteUrl("/news/a-notice", env)).toBe(
      "https://example.org/news/a-notice",
    );
  });

  it("gives the home page no trailing slash", () => {
    expect(absoluteUrl("/", env)).toBe("https://example.org");
  });
});

describe("analyticsId", () => {
  it("is null before launch, even with an ID set", () => {
    expect(analyticsId({ NEXT_PUBLIC_GA_ID: "G-TEST" })).toBeNull();
    expect(
      analyticsId({ NEXT_PUBLIC_GA_ID: "G-TEST", ALLOW_INDEXING: "false" }),
    ).toBeNull();
  });

  it("is null after launch when no ID is set", () => {
    expect(analyticsId({ ALLOW_INDEXING: "true" })).toBeNull();
    expect(
      analyticsId({ ALLOW_INDEXING: "true", NEXT_PUBLIC_GA_ID: "  " }),
    ).toBeNull();
  });

  it("is the ID on the launched site", () => {
    expect(
      analyticsId({ ALLOW_INDEXING: "true", NEXT_PUBLIC_GA_ID: " G-TEST " }),
    ).toBe("G-TEST");
  });
});

describe("placeholders in text for search engines", () => {
  it("recognises a placeholder", () => {
    expect(isPlaceholder("[[TODO: tagline, one short line]]")).toBe(true);
    expect(isPlaceholder("A real tagline")).toBe(false);
    expect(isPlaceholder(undefined)).toBe(false);
  });

  it("hands on real text only", () => {
    expect(realText("  A real description.  ")).toBe("A real description.");
    expect(realText("[[TODO: description]]")).toBeUndefined();
    expect(realText("")).toBeUndefined();
    expect(realText(null)).toBeUndefined();
  });
});

const SITE_NAME = "Example Students Association";

describe("pageMetadata", () => {
  it("sets the title, description, canonical address and share preview", () => {
    const metadata = pageMetadata({
      siteName: SITE_NAME,
      title: "Downloads",
      description: "Documents and forms.",
      path: "/downloads",
    });
    expect(metadata.title).toBe("Downloads");
    expect(metadata.description).toBe("Documents and forms.");
    expect(metadata.alternates).toEqual({ canonical: "/downloads" });
    expect(metadata.openGraph).toMatchObject({
      title: "Downloads",
      description: "Documents and forms.",
      url: "/downloads",
      type: "website",
      siteName: SITE_NAME,
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("leaves out a description that is still a placeholder", () => {
    const metadata = pageMetadata({
      siteName: SITE_NAME,
      title: "About Us",
      description: "[[TODO: one sentence]]",
      path: "/about",
    });
    expect(metadata.description).toBeUndefined();
    expect(metadata.openGraph?.description).toBeUndefined();
  });

  it("names the default share image, unless the page has its own", () => {
    const usual = pageMetadata({
      siteName: SITE_NAME,
      title: "Downloads",
      path: "/downloads",
    });
    expect(usual.openGraph?.images).toMatchObject([
      { url: "/opengraph-image" },
    ]);
    expect(usual.twitter?.images).toMatchObject([{ url: "/opengraph-image" }]);

    const notice = pageMetadata({
      siteName: SITE_NAME,
      title: "A notice",
      path: "/news/a-notice",
      hasOwnShareImage: true,
    });
    // The field must be absent, not just empty, or the page's own image
    // file is passed over.
    expect(notice.openGraph).not.toHaveProperty("images");
    expect(notice.twitter).not.toHaveProperty("images");
  });

  it("lets a page add to the share preview", () => {
    const metadata = pageMetadata({
      siteName: SITE_NAME,
      title: "A notice",
      path: "/news/a-notice",
      openGraph: { type: "article", publishedTime: "2026-12-01T06:00:00Z" },
    });
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-12-01T06:00:00Z",
      url: "/news/a-notice",
    });
  });
});
