import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/** The fixed routes of the site. Notice pages are added by the tests that use them. */
export const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/news",
  "/downloads",
  "/contact",
  "/search",
  "/styleguide",
];

/** Notice pages from the sample data, picked to cover the awkward cases. */
export const noticeRoutes = [
  "/news/page/2",
  "/news/call-for-abstracts-2027",
  "/news/conference-registration-2027",
  "/news/sample-notice-with-a-table",
  "/news/sample-notice-with-a-long-title",
  "/news/sample-event-notice",
];

/** Search results, and an address with nothing behind it. */
export const otherRoutes = ["/search?q=sample", "/no-such-page"];

export const allRoutes = [...staticRoutes, ...noticeRoutes, ...otherRoutes];

export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

/** Opens a page as a first-time visitor whose device is set to the given theme. */
export async function gotoInTheme(page: Page, route: string, theme: Theme) {
  await page.emulateMedia({ colorScheme: theme });
  await page.goto(route);
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
}

/**
 * Runs the axe accessibility checks for WCAG 2.2 level AA and fails on any
 * serious or critical issue (spec section 12.2).
 */
export async function expectNoSeriousViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  const serious = results.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => ({
      rule: v.id,
      impact: v.impact,
      help: v.help,
      where: v.nodes.map((node) => node.target.join(" ")).slice(0, 5),
    }));

  expect(serious).toEqual([]);
}
