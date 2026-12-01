import { expect, test } from "@playwright/test";
import { allRoutes } from "./helpers";

// Follows every link on every page (build plan, Phase 8): each one on this
// site must lead to a page that exists, each link to a part of a page must
// find that part, and each phone and email link must be well formed.
test("every link on the site leads somewhere", async ({ page, request }) => {
  test.setTimeout(180_000);

  const pages = new Set<string>();
  const anchors = new Map<string, Set<string>>();
  const contact = new Set<string>();
  const external = new Set<string>();

  for (const route of allRoutes) {
    if (route === "/no-such-page") continue;
    await page.goto(route);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? ""),
      );

    for (const href of hrefs) {
      if (/^(mailto:|tel:)/.test(href)) contact.add(href);
      else if (/^https?:\/\//.test(href)) external.add(href);
      else {
        const url = new URL(href, `http://site${route}`);
        const path = url.pathname + url.search;
        pages.add(path);
        if (url.hash) {
          if (!anchors.has(path)) anchors.set(path, new Set());
          anchors.get(path)?.add(url.hash.slice(1));
        }
      }
    }
  }

  expect(pages.size).toBeGreaterThan(20);

  // Every page linked to exists.
  for (const path of pages) {
    const response = await request.get(path);
    expect(response.status(), `link to ${path}`).toBeLessThan(400);
  }

  // Every part of a page linked to exists.
  for (const [path, ids] of anchors) {
    await page.goto(path);
    for (const id of ids) {
      expect(
        await page.evaluate(
          (value) => document.getElementById(value) !== null,
          id,
        ),
        `link to ${path}#${id}`,
      ).toBe(true);
    }
  }

  // Phone and email links are well formed.
  for (const href of contact) {
    expect(href).toMatch(
      /^(tel:\+?\d{9,15}|mailto:[^@\s]+@[^@\s]+\.[a-z]{2,})$/,
    );
  }
  expect([...contact]).toContain("tel:+254733973038");
  expect([...contact]).toContain("mailto:kendsaofficial@gmail.com");

  // Links to other sites are full, secure addresses. They are not fetched.
  for (const href of external) {
    expect(href).toMatch(/^https:\/\//);
  }
});
