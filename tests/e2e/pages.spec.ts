import { expect, test } from "@playwright/test";
import { about } from "../../src/content/about";
import { ui } from "../../src/content/ui";

test.describe("About Us", () => {
  test("shows its parts in the order of the spec", async ({ page }) => {
    await page.goto("/about");
    const headings = await page
      .getByRole("main")
      .getByRole("heading", { level: 2 })
      .allTextContents();
    // The parts the client has sent text for. Functions, Goal and Core values
    // show again, in the order of the spec, when they have content.
    expect(headings).toEqual([
      "Why It Exists",
      "How It Began",
      "Vision",
      "Mission",
      "History",
      "Leadership structure",
      "Standing committees",
      "Partners",
      "Sponsors",
      "Officials 2024/2025",
      "Leadership by year",
    ]);
  });

  test("opens an office holder's biography in place", async ({ page }) => {
    await page.goto("/about");
    const roles = page
      .getByRole("main")
      .locator("section[aria-labelledby='leadership-title'] > div > ul > li");
    await expect(roles).toHaveCount(about.roles?.length ?? 0);

    const named = (about.roles ?? []).filter((role) => role.holder?.bio);
    expect(named.length).toBeGreaterThan(0);
    for (const role of named) {
      const card = roles.filter({ hasText: role.text });
      await expect(card).toContainText(role.holder?.name ?? "");
      if (role.holder?.image) {
        // The portrait is at the top of the card, above the role's title.
        const portrait = card.getByRole("img", {
          name: role.holder.image.alt,
          exact: true,
        });
        await expect(portrait).toBeVisible();
        const top = (await portrait.boundingBox())?.y ?? 0;
        const title = await card
          .getByRole("heading", { level: 3 })
          .boundingBox();
        expect(top).toBeLessThan(title?.y ?? 0);
      }

      // Closed at first. Opening it shows the words and widens the card.
      // The biography's opening words stand for the rest of it.
      const opening = (role.holder?.bio ?? "")
        .replace(/[#*_`>]/g, "")
        .trim()
        .split(/\s+/)
        .slice(0, 6)
        .join(" ");
      const heading = card.getByText(opening).first();
      await expect(heading).toBeHidden();
      const closedWidth = (await card.boundingBox())?.width ?? 0;
      await card.locator("summary").click();
      await expect(heading).toBeVisible();
      const openWidth = (await card.boundingBox())?.width ?? 0;
      expect(openWidth).toBeGreaterThanOrEqual(closedWidth);
      const viewport = page.viewportSize()?.width ?? 0;
      if (viewport >= 1024) expect(openWidth).toBeGreaterThan(closedWidth * 2);

      // And it closes again, by keyboard.
      await card.locator("summary").press("Enter");
      await expect(heading).toBeHidden();
    }
  });

  test("shows the history, the roles, the committees and the partners", async ({
    page,
  }) => {
    await page.goto("/about");
    const main = page.getByRole("main");
    const history = main.locator("#history");
    // The timeline's own entries. An entry's photos are a list inside it.
    const entries = history.locator("ol > li");
    await expect(entries).toHaveCount(15);
    await expect(entries.first()).toContainText("KENDSA launched");

    // Each event's photos sit in its own entry, and each has a description.
    // Photos after the fourth wait behind "More photos", which opens them.
    // The pages of an entry's document are pictures too, always shown.
    const events = about.events ?? [];
    for (const event of events.filter((e) => e.photos?.length)) {
      const entry = entries.filter({ hasText: event.title });
      const count = event.photos?.length ?? 0;
      const pages = event.document?.pages.length ?? 0;
      if (count > 4) {
        await expect(entry.getByRole("img")).toHaveCount(4 + pages);
        await entry.getByText(ui.morePhotos).click();
      }
      await expect(entry.getByRole("img")).toHaveCount(count + pages);
      for (const photo of event.photos ?? []) {
        await expect(
          entry.getByRole("img", { name: photo.alt, exact: true }),
        ).toHaveCount(1);
      }
    }

    // An entry's document says what it is, then shows each of its pages,
    // each with a description.
    for (const event of events.filter((e) => e.document)) {
      const entry = entries.filter({ hasText: event.title });
      await expect(
        entry.getByRole("figure", { name: event.document?.title }),
      ).toBeVisible();
      for (const page of event.document?.pages ?? []) {
        await expect(
          entry.getByRole("img", { name: page.alt, exact: true }),
        ).toHaveCount(1);
      }
    }
    await expect(
      main.getByRole("heading", { level: 3, name: "President", exact: true }),
    ).toBeVisible();
    await expect(
      main.locator("#committees").getByRole("heading", { level: 3 }),
    ).toHaveCount((about.committees ?? []).length);
    // Tara Wangui Njoroge is the National Officer of Maternal, Infant and
    // Child Nutrition, with a portrait and a biography under her name.
    await expect(
      main
        .locator("#committees")
        .getByText("Tara Wangui Njoroge", { exact: true }),
    ).toBeVisible();
    // Every partner is named. Each logo sits in its partner's card, and the
    // partners with a logo come first.
    const partners = about.partners ?? [];
    const partnerNames = main
      .locator("#partners")
      .getByRole("heading", { level: 3 });
    await expect(partnerNames).toHaveCount(partners.length);
    await expect(main.locator("#partners img")).toHaveCount(
      partners.filter((partner) => partner.logo).length,
    );
    await expect(partnerNames.first()).toHaveText(
      partners.find((partner) => partner.logo)?.name ?? "",
    );

    // The sponsors have a part of their own, laid out the same way.
    const sponsors = about.sponsors ?? [];
    await expect(
      main.locator("#sponsors").getByRole("heading", { level: 3 }),
    ).toHaveCount(sponsors.length);
    await expect(main.locator("#sponsors img")).toHaveCount(
      sponsors.filter((sponsor) => sponsor.logo).length,
    );

    // The officials of 2024/2025 are the last part before the closing strip:
    // a card each, with the name, the position and the institution.
    const officials = about.officials ?? [];
    await expect(
      main.locator("#officials").getByRole("heading", { level: 3 }),
    ).toHaveCount(officials.length);

    // Each year's main office holders, in a card for the year.
    const years = about.leadershipHistory ?? [];
    await expect(
      main.locator("#past-leadership").getByRole("heading", { level: 3 }),
    ).toHaveCount(years.length);
  });

  test("a link from the home page lands on the part of the page it names", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .locator('[data-section="trust"]')
      .getByRole("link")
      .first()
      .click();
    await expect(page).toHaveURL(/\/about#why$/);
    await expect(page.locator("#why")).toBeInViewport();
  });

  test("the History link in the menu lands on the history section", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("button", { name: "About Us" }).click();
    await nav.getByRole("link", { name: "History" }).click();
    await expect(page).toHaveURL(/\/about#history$/);
    await expect(page.locator("#history")).toBeInViewport();
  });

  test("ends with a link to Contact Us", async ({ page }) => {
    await page.goto("/about");
    await expect(
      page.getByRole("main").getByRole("link", { name: "Contact Us" }).last(),
    ).toHaveAttribute("href", "/contact");
  });
});

test.describe("Contact Us", () => {
  test("shows a card for each way to reach KENDSA, and no address, map or form", async ({
    page,
  }) => {
    await page.goto("/contact");
    const main = page.getByRole("main");
    // KENDSA has no physical office, so there is nothing to visit or find.
    await expect(main.getByRole("heading", { level: 2 })).toHaveText([
      "We would love to hear from you.",
    ]);
    await expect(main.getByRole("heading", { level: 3 })).toHaveText([
      "Phone",
      "Email",
      "Postal address",
    ]);
    await expect(
      main.getByRole("link", { name: "Call +254 733 973 038" }),
    ).toHaveAttribute("href", "tel:+254733973038");
    await expect(main.getByRole("link", { name: "Email us" })).toHaveAttribute(
      "href",
      "mailto:kendsaofficial@gmail.com",
    );
    await expect(main).toContainText("kendsaofficial@gmail.com");
    await expect(main.locator("img")).toHaveCount(0);
    await expect(main.locator("form")).toHaveCount(0);
    await expect(main.locator("iframe")).toHaveCount(0);
  });
});

test.describe("search", () => {
  test("finds a page", async ({ page }) => {
    await page.goto("/search?q=downloads");
    const group = page.getByRole("region", { name: /^Pages/ });
    await expect(
      group.getByRole("link", { name: "Downloads" }),
    ).toHaveAttribute("href", "/downloads");
  });

  test("finds a notice, with its date", async ({ page }) => {
    await page.goto("/search?q=abstracts");
    const group = page.getByRole("region", { name: /^Notices/ });
    const first = group.getByRole("listitem").first();
    await expect(
      first.getByRole("link", { name: /^Call for abstracts/ }),
    ).toHaveAttribute("href", "/news/call-for-abstracts-2027");
    await expect(first.locator("time")).toHaveText("1 Dec 2026");
  });

  test("finds a document, with its category", async ({ page }) => {
    await page.goto("/search?q=guideline");
    const group = page.getByRole("region", { name: "Documents (2)" });
    await expect(group.getByRole("listitem")).toHaveCount(2);
    await expect(group.getByRole("listitem").first()).toContainText(
      "Sample guidelines",
    );
    await expect(group.getByRole("link").first()).toHaveAttribute(
      "target",
      "_blank",
    );
  });

  test("groups the results and counts them", async ({ page }) => {
    await page.goto("/search?q=sample");
    await expect(
      page.getByRole("heading", { level: 2, name: "Notices (11)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Documents (9)" }),
    ).toBeVisible();
    await expect(page.getByRole("status")).toContainText("“sample”: 20");
    // Hidden rows are never found.
    await expect(page.getByRole("main")).not.toContainText("not published");
  });

  test("keeps the query in the field", async ({ page }) => {
    await page.goto("/search?q=abstracts");
    await expect(page.getByRole("main").getByRole("searchbox")).toHaveValue(
      "abstracts",
    );
  });

  test("says so when nothing is found, and offers three places to look", async ({
    page,
  }) => {
    await page.goto("/search?q=zebra");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", {
        level: 2,
        name: "Nothing matched your search.",
      }),
    ).toBeVisible();
    for (const [name, href] of [
      ["News & Notices", "/news"],
      ["Downloads", "/downloads"],
      ["Contact Us", "/contact"],
    ]) {
      await expect(main.getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
  });

  test("asks for more when the query is under two characters", async ({
    page,
  }) => {
    for (const route of ["/search", "/search?q=a", "/search?q=%20%20"]) {
      await page.goto(route);
      await expect(page.getByRole("main")).toContainText(
        "Type at least two characters",
      );
      await expect(page.getByRole("status")).toHaveCount(0);
    }
  });

  test("copes with quotes, percent signs, SQL words and markup", async ({
    page,
  }) => {
    const queries = [
      `%`,
      `100%`,
      `'`,
      `"unclosed`,
      `'; DROP TABLE notices; --`,
      `SELECT * FROM notices`,
      `<script>window.hacked = true</script>`,
      `a OR b AND -c`,
    ];
    for (const query of queries) {
      const response = await page.goto(
        `/search?q=${encodeURIComponent(query)}`,
      );
      expect(response?.status(), query).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Search",
      );
      await expect(page.getByRole("main")).not.toContainText(
        "not available at the moment",
      );
    }
    expect(
      await page.evaluate(() => "hacked" in window),
      "markup in a query must not run",
    ).toBe(false);
  });

  test("cuts a long query to 80 characters", async ({ page }) => {
    await page.goto(`/search?q=${"a".repeat(200)}`);
    const value = await page
      .getByRole("main")
      .getByRole("searchbox")
      .inputValue();
    expect(value).toHaveLength(80);
  });

  test("is never indexed", async ({ page }) => {
    await page.goto("/search?q=abstracts");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });
});

test.describe("with JavaScript switched off", () => {
  test.use({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 800 },
  });

  test("the header search works and shows results", async ({ page }) => {
    await page.goto("/about");
    const search = page.getByRole("banner").getByRole("search");
    await search.getByRole("searchbox").fill("abstracts");
    await search.getByRole("button", { name: "Search" }).click();

    await expect(page).toHaveURL(/\/search\?q=abstracts$/);
    await expect(
      page.getByRole("main").getByRole("link", { name: /^Call for abstracts/ }),
    ).toBeVisible();
  });

  test("the navigation is in the page", async ({ page }) => {
    await page.goto("/about");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Downloads" })).toBeVisible();
    await nav.getByRole("link", { name: "News & Notices" }).click();
    await expect(page).toHaveURL(/\/news$/);
    await expect(
      page.getByRole("list", { name: "News & Notices" }).getByRole("listitem"),
    ).toHaveCount(10);
  });
});

test.describe("an address with nothing behind it", () => {
  test("shows the not-found page with a search and three links", async ({
    page,
  }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);

    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
    await expect(main.getByRole("searchbox")).toBeVisible();
    for (const [name, href] of [
      ["Home", "/"],
      ["News & Notices", "/news"],
      ["Contact Us", "/contact"],
    ]) {
      await expect(main.getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
    await expect(page).toHaveTitle(/Page not found/);
  });

  test("its search form works", async ({ page }) => {
    await page.goto("/no-such-page");
    const main = page.getByRole("main");
    await main.getByRole("searchbox").fill("downloads");
    await main.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/search\?q=downloads$/);
  });
});
