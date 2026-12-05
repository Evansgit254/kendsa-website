import { test } from "@playwright/test";
import { pages } from "../../src/content/pages";
import {
  allRoutes,
  expectNoSeriousViolations,
  gotoInTheme,
  themes,
} from "./helpers";

// The automated axe checks, on every route, in both themes (spec section
// 12.2). They fail on any serious or critical issue, including contrast.
const routes = [...allRoutes, "/search?q=zebra"];

for (const route of routes) {
  for (const theme of themes) {
    test(`${route} has no serious accessibility issues in the ${theme} theme`, async ({
      page,
    }) => {
      await gotoInTheme(page, route, theme);
      await expectNoSeriousViolations(page);
    });
  }
}

test("the open mobile menu has no serious accessibility issues", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  for (const theme of themes) {
    await gotoInTheme(page, "/", theme);
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("button", { name: pages.services.title })
      .click();
    await expectNoSeriousViolations(page);
  }
});

test("an open submenu has no serious accessibility issues", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const theme of themes) {
    await gotoInTheme(page, "/", theme);
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("button", { name: "About Us" })
      .click();
    await expectNoSeriousViolations(page);
  }
});
