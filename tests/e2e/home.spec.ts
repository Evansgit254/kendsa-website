import { expect, test } from "@playwright/test";
import { services } from "../../src/content/services";

test.describe("home page", () => {
  test("shows its nine sections in order", async ({ page }) => {
    await page.goto("/");
    const sections = await page
      .locator("main [data-section]")
      .evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-section")),
      );
    expect(sections).toEqual([
      "hero",
      "band",
      "callout",
      "services",
      "trust",
      "notices",
      "featured",
      "values",
      "contact",
    ]);
  });

  test("the hero holds the H1 and two buttons", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator('[data-section="hero"]');
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByRole("link")).toHaveCount(2);
  });

  test("only the hero photo is loaded ahead of the rest", async ({ page }) => {
    await page.goto("/");
    const preloads = page.locator('link[rel="preload"][as="image"]');
    await expect(preloads).toHaveCount(1);
    const heroSrc = await page
      .locator('[data-section="hero"] img')
      .getAttribute("src");
    const preloaded =
      (await preloads.getAttribute("href")) ??
      (await preloads.getAttribute("imagesrcset"));
    expect(preloaded).toContain(heroSrc ?? "no hero image");
  });

  test("the callout opens the registration form", async ({ page }) => {
    await page.goto("/");
    const callout = page.locator('[data-section="callout"]');
    await expect(
      callout.getByRole("heading", { name: "Registration is now open" }),
    ).toBeVisible();
    // The form is the client's own, on another site, so it opens in a new tab.
    const link = callout.getByRole("link", {
      name: "Register for the conference",
    });
    await expect(link).toHaveAttribute(
      "href",
      "https://forms.gle/ifSwWM25khuYdRo49",
    );
    await expect(link).toHaveAttribute("target", "_blank");
  });

  test("the first service card shows the conference poster, whole", async ({
    page,
  }) => {
    await page.goto("/");
    const lead = page.locator('[data-section="services"] a').first();
    const poster = lead.getByRole("img", {
      name: services[0].image?.alt,
      exact: true,
    });
    await expect(poster).toBeVisible();
    await expect(lead).toHaveAttribute("href", `/services#${services[0].slug}`);
    // No other card carries a picture.
    await expect(
      page.locator('[data-section="services"]').getByRole("img"),
    ).toHaveCount(1);
  });

  test("each service card lands on its block on the Services page", async ({
    page,
  }) => {
    await page.goto("/");
    const cards = page.locator('[data-section="services"] a');
    const hrefs = await cards.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? ""),
    );
    expect(hrefs).toHaveLength(8);

    for (const [index, href] of hrefs.entries()) {
      expect(href).toMatch(/^\/services#[a-z0-9-]+$/);
      await page.goto("/");
      const card = cards.nth(index);
      // The card's number matches its place in the grid.
      await expect(card).toContainText(String(index + 1).padStart(2, "0"));
      await card.click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      const block = page.locator(`#${href.split("#")[1]}`);
      await expect(block).toBeInViewport();
      await expect(block).toContainText(String(index + 1).padStart(2, "0"));
    }
  });

  test("the trust and featured sections show three items each, and the values four", async ({
    page,
  }) => {
    await page.goto("/");
    // The client's mission has four points (spec section 6.1).
    for (const [name, count] of [
      ["trust", 3],
      ["featured", 3],
      ["values", 4],
    ] as const) {
      await expect(
        page
          .locator(`[data-section="${name}"]`)
          .getByRole("heading", { level: 3 }),
      ).toHaveCount(count);
    }
    await expect(
      page.locator('[data-section="values"]').getByRole("link"),
    ).toHaveAttribute("href", "/about");
  });

  test("the latest notices show three cards, newest first", async ({
    page,
  }) => {
    await page.goto("/");
    const notices = page.locator('[data-section="notices"]');
    const cards = notices.getByRole("listitem");
    await expect(cards).toHaveCount(3);
    await expect(cards.first()).toContainText("Latest");
    await expect(cards.first()).toContainText("Registration details");
    await expect(cards.nth(1)).not.toContainText("Latest");

    // Each "Read notice" link carries its notice's title for screen readers.
    const names = await notices
      .getByRole("link", { name: /^Read notice/ })
      .evaluateAll((links) => links.map((link) => link.textContent));
    expect(new Set(names).size).toBe(3);

    await expect(
      notices.getByRole("link", { name: "View all notices" }),
    ).toHaveAttribute("href", "/news");
  });

  test("the contact call to action starts an email and shows the phone", async ({
    page,
  }) => {
    await page.goto("/");
    const contact = page.locator('[data-section="contact"]');
    await expect(
      contact.getByRole("link", { name: "Email us" }),
    ).toHaveAttribute("href", "mailto:kendsaofficial@gmail.com");
    await expect(
      contact.getByRole("link", { name: "+254 733 973 038" }),
    ).toHaveAttribute("href", "tel:+254733973038");
  });
});

test.describe("Services page", () => {
  test("has one numbered block per service", async ({ page }) => {
    await page.goto("/services");
    await expect(page.locator("main section[id]")).toHaveCount(8);
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(
      // Eight services, plus the footer's three headings.
      11,
    );
  });

  test("an entry's pictures show in it, each with its description", async ({
    page,
  }) => {
    await page.goto("/services");
    for (const service of services.filter((s) => s.photos?.length)) {
      const entry = page.locator(`#${service.slug}`);
      for (const photo of service.photos ?? []) {
        await expect(
          entry.getByRole("img", { name: photo.alt, exact: true }),
        ).toHaveCount(1);
      }
    }
  });

  test("the side list shows from 1024px and jumps to a service", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/services");
    const side = page.getByRole("navigation", {
      name: "Sections on this page",
    });
    await expect(side).toBeVisible();
    const { slug } = services[5];
    await side.getByRole("link").nth(5).click();
    await expect(page).toHaveURL(new RegExp(`/services#${slug}$`));
    await expect(page.locator(`#${slug}`)).toBeInViewport();
  });

  test("the jump menu shows below 1024px and works", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/services");
    await page.getByText("Jump to a section").click();
    const menu = page.getByRole("navigation", {
      name: "Sections on this page",
    });
    await expect(menu).toBeVisible();
    const { slug } = services[2];
    await menu.getByRole("link").nth(2).click();
    await expect(page).toHaveURL(new RegExp(`/services#${slug}$`));
    await expect(page.locator(`#${slug}`)).toBeInViewport();
  });
});
