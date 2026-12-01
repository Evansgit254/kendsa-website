import { expect, test } from "@playwright/test";
import {
  expectNoSeriousViolations,
  gotoInTheme,
  staticRoutes,
  themes,
} from "./helpers";

test.describe("navigation at 1280px", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test("a submenu opens and closes by mouse", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const about = nav.getByRole("button", { name: "About Us" });
    const services = nav.getByRole("button", { name: "Services" });
    const whoWeAre = nav.getByRole("link", { name: "Who We Are" });

    await expect(about).toHaveAttribute("aria-expanded", "false");
    await expect(whoWeAre).toBeHidden();

    await about.click();
    await expect(about).toHaveAttribute("aria-expanded", "true");
    await expect(whoWeAre).toBeVisible();

    // Only one submenu is open at a time.
    await services.click();
    await expect(services).toHaveAttribute("aria-expanded", "true");
    await expect(about).toHaveAttribute("aria-expanded", "false");
    await expect(whoWeAre).toBeHidden();

    // A click outside closes it.
    await page.mouse.click(1240, 560);
    await expect(services).toHaveAttribute("aria-expanded", "false");
  });

  test("a submenu works by keyboard", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const about = nav.getByRole("button", { name: "About Us" });

    await about.focus();
    await page.keyboard.press("Enter");
    await expect(about).toHaveAttribute("aria-expanded", "true");

    // Escape closes it and puts focus back on its button.
    await page.keyboard.press("Tab");
    await expect(nav.getByRole("link", { name: "Who We Are" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(about).toHaveAttribute("aria-expanded", "false");
    await expect(about).toBeFocused();

    // Tabbing past its last link closes it.
    await page.keyboard.press("Enter");
    const links = nav.locator("ul ul").first().getByRole("link");
    const count = await links.count();
    for (let i = 0; i < count + 1; i += 1) await page.keyboard.press("Tab");
    await expect(about).toHaveAttribute("aria-expanded", "false");
  });

  test("a submenu link goes to its page and is marked as current", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("button", { name: "About Us" }).click();
    await nav.getByRole("link", { name: "Contact Us" }).click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Contact Us" }),
    ).toBeVisible();

    const about = nav.getByRole("button", { name: "About Us" });
    await expect(about).toHaveAttribute("aria-expanded", "false");
    await about.click();
    await expect(nav.getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("a top-level link is marked as the current page", async ({ page }) => {
    await page.goto("/downloads");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Downloads" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(nav.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  test("the skip link is the first stop and jumps to the page", async ({
    page,
  }) => {
    await page.goto("/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("the header search goes to the search page", async ({ page }) => {
    await page.goto("/");
    const search = page.getByRole("banner").getByRole("search");
    await search.getByRole("searchbox").fill("abstracts");
    await search.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/search\?q=abstracts$/);
  });
});

test.describe("mobile menu at 390px", () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test("opens, shows its parts and closes on Escape", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    const nav = page.getByRole("navigation", { name: "Main" });

    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(nav).toBeHidden();

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(nav).toBeVisible();
    await expect(page.getByRole("banner").getByRole("searchbox")).toBeVisible();

    // A submenu is an accordion inside the panel.
    const about = nav.getByRole("button", { name: "About Us" });
    await about.click();
    await expect(about).toHaveAttribute("aria-expanded", "true");
    await expect(nav.getByRole("link", { name: "Who We Are" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(nav).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("closes after a link is followed", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    await button.click();
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Downloads" })
      .click();

    await expect(page).toHaveURL(/\/downloads$/);
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("works by keyboard", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Tab");
    await expect(page.getByRole("banner").getByRole("searchbox")).toBeFocused();
  });
});

test.describe("dark mode", () => {
  test("follows the device on a first visit", async ({ page }) => {
    await gotoInTheme(page, "/", "dark");
    await gotoInTheme(page, "/", "light");
  });

  test("the switch names the mode it changes to, and the choice is remembered", async ({
    page,
  }) => {
    await gotoInTheme(page, "/", "light");
    const html = page.locator("html");

    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(
      page.getByRole("button", { name: "Switch to light mode" }),
    ).toBeVisible();

    // The choice outlasts a reload and wins over the device setting.
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");

    await page.getByRole("button", { name: "Switch to light mode" }).click();
    await expect(html).toHaveAttribute("data-theme", "light");
  });

  test("the theme is set before the page finishes loading", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    // Read the attribute from a script that runs before any of the site's own.
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        (window as unknown as { themeAtLoad?: string }).themeAtLoad =
          document.documentElement.dataset.theme;
      });
    });
    await page.goto("/");
    const themeAtLoad = await page.evaluate(
      () => (window as unknown as { themeAtLoad?: string }).themeAtLoad,
    );
    expect(themeAtLoad).toBe("dark");
  });
});

test.describe("accessibility of the style guide", () => {
  for (const theme of themes) {
    test(`has no serious issues in the ${theme} theme`, async ({ page }) => {
      await gotoInTheme(page, "/styleguide", theme);
      await expectNoSeriousViolations(page);
    });
  }
});

test.describe("page structure", () => {
  for (const route of staticRoutes) {
    test(`${route} has one H1 and one main landmark`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("main")).toHaveCount(1);
      await expect(page.getByRole("banner")).toHaveCount(1);
      await expect(page.getByRole("contentinfo")).toHaveCount(1);
    });
  }
});

test.describe("layout at 360px", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const route of staticRoutes) {
    test(`${route} does not scroll sideways`, async ({ page }) => {
      await page.goto(route);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
