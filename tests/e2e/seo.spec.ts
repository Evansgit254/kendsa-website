import { expect, test, type Page } from "@playwright/test";
import { home } from "../../src/content/home";
import { pages } from "../../src/content/pages";
import { site } from "../../src/content/site";

const meta = (page: Page, selector: string) =>
  page.locator(selector).first().getAttribute("content");

const jsonLd = (page: Page) =>
  page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((nodes) =>
      nodes.map((node) => JSON.parse(node.textContent ?? "{}")),
    );

test.describe("page titles, descriptions and share previews", () => {
  test("the home page is titled with the short name, then the full name", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(
      "KENDSA | Kenya Nutrition and Dietetics Students Association",
    );
  });

  for (const [route, name] of [
    ["/about", pages.about.searchTitle ?? ""],
    ["/services", pages.services.searchTitle ?? ""],
    ["/news", pages.news.searchTitle ?? ""],
    ["/news/page/2", "News & Notices, page 2"],
    ["/downloads", "Downloads"],
    ["/contact", "Contact Us"],
  ]) {
    test(`${route} has its own title, canonical address and share image`, async ({
      page,
      baseURL,
    }) => {
      await page.goto(route);
      await expect(page).toHaveTitle(`${name} | KENDSA`);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${baseURL}${route}`,
      );
      expect(await meta(page, 'meta[property="og:title"]')).toBe(name);
      expect(await meta(page, 'meta[property="og:url"]')).toBe(
        `${baseURL}${route}`,
      );
      expect(await meta(page, 'meta[property="og:image"]')).toContain(
        "/opengraph-image",
      );
      expect(await meta(page, 'meta[name="twitter:card"]')).toBe(
        "summary_large_image",
      );
    });
  }

  test("a page has a description, and no placeholder reaches a search engine", async ({
    page,
  }) => {
    await page.goto("/downloads");
    expect(await meta(page, 'meta[name="description"]')).toContain(
      "Documents and forms",
    );
    // A description that is still a placeholder is left out of the page. The
    // unit tests cover that; this checks that none slips through on any route.
    for (const route of ["/", "/about", "/services"]) {
      await page.goto(route);
      expect(await page.content()).not.toMatch(
        /<meta[^>]+content="[^"]*\[\[TODO/,
      );
    }
  });

  test("a notice has its own title, description and share image", async ({
    page,
    baseURL,
  }) => {
    const route = "/news/call-for-abstracts-2027";
    await page.goto(route);
    await expect(page).toHaveTitle(/^Call for abstracts: .*KENDSA.* 2027$/);
    expect(await meta(page, 'meta[name="description"]')).toContain(
      "Abstracts are invited",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${baseURL}${route}`,
    );
    expect(await meta(page, 'meta[property="og:type"]')).toBe("article");

    const image = await meta(page, 'meta[property="og:image"]');
    expect(image).toContain(`${route}/opengraph-image`);
    const response = await page.request.get(image ?? "");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
  });

  test("the default share image can be fetched", async ({ request }) => {
    const response = await request.get("/opengraph-image");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
  });
});

test.describe("structured data", () => {
  test("the home page describes the organisation", async ({ page }) => {
    await page.goto("/");
    const data = await jsonLd(page);
    const organisation = data.find((item) => item["@type"] === "Organization");
    expect(organisation).toMatchObject({
      name: "Kenya Nutrition and Dietetics Students Association",
      alternateName: "KENDSA",
      email: "kendsaofficial@gmail.com",
    });
    // No social media profile is linked until the client confirms each one.
    expect(organisation).not.toHaveProperty("sameAs");
    expect(JSON.stringify(organisation)).not.toContain("[[TODO");
  });

  test("an inner page carries its breadcrumb trail", async ({ page }) => {
    await page.goto("/downloads");
    const data = await jsonLd(page);
    const trail = data.find((item) => item["@type"] === "BreadcrumbList");
    expect(
      trail.itemListElement.map((item: { name: string }) => item.name),
    ).toEqual(["Home", "Downloads"]);
  });

  test("the conference notice describes the event, with an image that loads", async ({
    page,
  }) => {
    await page.goto("/news/conference-theme-2027");
    const data = await jsonLd(page);
    expect(data.find((item) => item["@type"] === "Event")).toMatchObject({
      startDate: "2027-03-03",
      endDate: "2027-03-04",
      location: { name: "Kisii University" },
    });
    // The image an article names must be one that can be fetched.
    const article = data.find((item) => item["@type"] === "NewsArticle");
    expect((await page.request.get(article.image)).status()).toBe(200);

    await page.goto("/news/call-for-abstracts-2027");
    const other = await jsonLd(page);
    expect(other.some((item) => item["@type"] === "Event")).toBe(false);
  });

  test("a notice is a news article with its headline and dates", async ({
    page,
  }) => {
    await page.goto("/news/call-for-abstracts-2027");
    const data = await jsonLd(page);
    const article = data.find((item) => item["@type"] === "NewsArticle");
    expect(article.headline).toMatch(/^Call for abstracts/);
    expect(article.datePublished).toMatch(/^2026-12-01T/);
    expect(article.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(data.some((item) => item["@type"] === "BreadcrumbList")).toBe(true);
  });
});

test.describe("sitemap", () => {
  test("lists the six pages and every published notice, and nothing else", async ({
    request,
    baseURL,
  }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const xml = await response.text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    for (const path of [
      "",
      "/about",
      "/services",
      "/news",
      "/downloads",
      "/contact",
    ]) {
      expect(urls).toContain(`${baseURL}${path}`);
    }
    expect(urls).toContain(`${baseURL}/news/call-for-abstracts-2027`);
    expect(urls).toHaveLength(6 + 14);

    const all = urls.join("\n");
    expect(all).not.toContain("/search");
    expect(all).not.toContain("/styleguide");
    expect(all).not.toContain("sample-unpublished-notice");
    expect(all).not.toContain("sample-future-notice");
  });
});

test.describe("pages that are never indexed", () => {
  for (const route of ["/search", "/search?q=abstracts", "/styleguide"]) {
    test(`${route} carries a noindex instruction`, async ({ page }) => {
      await page.goto(route);
      expect(await meta(page, 'meta[name="robots"]')).toContain("noindex");
    });
  }
});

test.describe("analytics", () => {
  test("does not load before launch", async ({ page }) => {
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(
      requests.filter((url) => /googletagmanager|google-analytics/.test(url)),
    ).toEqual([]);
    expect(await page.content()).not.toContain("googletagmanager");
  });
});

test.describe("response headers", () => {
  for (const route of [
    "/",
    "/news/call-for-abstracts-2027",
    "/search?q=a",
    "/no-such-page",
    "/robots.txt",
  ]) {
    test(`${route} sends the security headers`, async ({ request }) => {
      const headers = (await request.get(route)).headers();
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["referrer-policy"]).toBe(
        "strict-origin-when-cross-origin",
      );
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["permissions-policy"]).toBe(
        "camera=(), microphone=(), geolocation=()",
      );
    });
  }
});

test.describe("links to other sites", () => {
  test("open in a new tab, say so, and carry noopener noreferrer", async ({
    page,
  }) => {
    // The links to other sites in the built-in content are the home page's
    // callout, while it opens the client's registration form, and the social
    // media profiles in the footer, of which none is linked until the client
    // confirms each one. tests/unit/app-link.test.tsx checks the same thing
    // without needing one.
    test.skip(
      site.socials.length === 0 &&
        !/^https?:\/\//.test(home.callout?.link.href ?? ""),
      "The content holds no link to another site yet.",
    );
    await page.goto("/");
    const external = page.locator('a[href^="http"]:not([href*="localhost"])');
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i += 1) {
      const link = external.nth(i);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toContainText("opens in a new tab");
    }
  });
});
