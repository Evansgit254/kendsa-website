import { expect, test, type Page } from "@playwright/test";

// Found by role, because a page left by a link stays in the document, hidden.
const noticeRows = (page: Page) =>
  page.getByRole("list", { name: "News & Notices" }).getByRole("listitem");

test.describe("notices list", () => {
  test("shows ten rows, each with a date, a label, a title and an excerpt", async ({
    page,
  }) => {
    await page.goto("/news");
    const rows = noticeRows(page);
    await expect(rows).toHaveCount(10);

    const first = rows.first();
    await expect(first.locator("time")).toHaveText("5 Dec 2026");
    await expect(first).toContainText("Conference");
    await expect(
      first.getByRole("heading", { level: 2 }).getByRole("link"),
    ).toHaveAttribute("href", "/news/conference-registration-2027");
    await expect(first).toContainText("Registration fees for the conference");
  });

  test("never lists an unpublished or future-dated notice", async ({
    page,
  }) => {
    for (const route of ["/news", "/news/page/2"]) {
      await page.goto(route);
      await expect(page.getByRole("main")).not.toContainText("not published");
      await expect(page.getByRole("main")).not.toContainText(
        "dated in the future",
      );
    }
  });

  test("pages forward and back", async ({ page }) => {
    await page.goto("/news");
    const pagination = page.getByRole("navigation", { name: "Pagination" });
    await expect(
      pagination.getByRole("link", { name: "page 1" }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      pagination.getByRole("link", { name: /Previous/ }),
    ).toHaveCount(0);

    await pagination.getByRole("link", { name: /Next/ }).click();
    await expect(page).toHaveURL(/\/news\/page\/2$/);
    await expect(noticeRows(page)).toHaveCount(4);
    await expect(page.getByText("Page 2 of 2")).toBeVisible();
    await expect(pagination.getByRole("link", { name: /Next/ })).toHaveCount(0);

    await pagination.getByRole("link", { name: /Previous/ }).click();
    await expect(page).toHaveURL(/\/news$/);
  });

  test("page 1 has one address", async ({ page }) => {
    const response = await page.goto("/news/page/1");
    await expect(page).toHaveURL(/\/news$/);
    expect(response?.status()).toBe(200);
  });

  test("a page past the end, or one that is not a number, is not found", async ({
    page,
  }) => {
    for (const route of ["/news/page/3", "/news/page/abc", "/news/page/02"]) {
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(404);
    }
  });
});

test.describe("a notice", () => {
  test("opens from the list and leads back to it", async ({ page }) => {
    await page.goto("/news");
    await page
      .getByRole("link", { name: /^Call for abstracts: 4th Annual KENDSA/ })
      .click();
    await expect(page).toHaveURL(/\/news\/call-for-abstracts-2027$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Call for abstracts/ }),
    ).toBeVisible();

    const main = page.getByRole("main");
    await expect(main.locator("time").first()).toHaveText("1 Dec 2026");
    await expect(
      main
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByRole("link", { name: "News & Notices" }),
    ).toHaveAttribute("href", "/news");

    await main.getByRole("link", { name: "Back to all notices" }).click();
    await expect(page).toHaveURL(/\/news$/);
  });

  test("renders its Markdown: headings, lists, bold and a quotation", async ({
    page,
  }) => {
    await page.goto("/news/call-for-abstracts-2027");
    const body = page.locator(".prose");
    await expect(
      body.getByRole("heading", { level: 2, name: "Sub-themes" }),
    ).toBeVisible();
    await expect(body.locator("ol > li")).toHaveCount(6);
    await expect(body.locator("blockquote")).toContainText(
      "Nutrition in Transition",
    );
    await expect(body.locator("strong").first()).toHaveText("Venue:");
    // The fees are in the text. The payment details are not.
    await expect(body).toContainText("Students: KES 200");
    await expect(body).toContainText(
      "Payment details are on the conference poster.",
    );
  });

  test("lists the registration fees for each period, and no payment details", async ({
    page,
  }) => {
    await page.goto("/news/conference-registration-2027");
    await expect(
      page.getByRole("heading", { level: 1, name: /^Registration details/ }),
    ).toBeVisible();

    const body = page.locator(".prose");
    // One list for each period, under a heading that gives its deadline.
    await expect(body.getByRole("heading", { level: 3 })).toHaveText([
      "Early bird, deadline 28 December 2026",
      "Late bird, deadline 2 March 2027",
      "Onsite",
    ]);
    await expect(body).toContainText(
      "Student: KES 1,200 without accommodation, KES 1,800 with accommodation",
    );
    await expect(body).toContainText(
      "Professional: KES 3,500 without accommodation, KES 6,000 with accommodation",
    );
    // Three periods, and three kinds of registration in each.
    await expect(
      body.getByRole("listitem").filter({ hasText: "with accommodation" }),
    ).toHaveCount(9);

    // The payment details stay on the poster: no account number is typed.
    await expect(body).toContainText(
      "The payment details are on the registration poster.",
    );
    expect(
      (await body.innerText()).replace(/\+254 733 973 038/g, ""),
    ).not.toMatch(/\d{5,}/);
  });

  test("links to its neighbours in time", async ({ page }) => {
    await page.goto("/news/conference-theme-2027");
    const more = page.getByRole("navigation", { name: "More notices" });
    await expect(
      more.getByRole("link", { name: /Newer notice/ }),
    ).toHaveAttribute("href", "/news/call-for-abstracts-2027");
    await expect(
      more.getByRole("link", { name: /Older notice/ }),
    ).toHaveAttribute("href", "/news/sample-office-closure-dates");

    // The newest notice has nothing newer.
    await page.goto("/news/conference-registration-2027");
    await expect(more.getByRole("link", { name: /Newer notice/ })).toHaveCount(
      0,
    );
    await expect(more.getByRole("link", { name: /Older notice/ })).toHaveCount(
      1,
    );
  });

  test("offers its attachment as a download in a new tab", async ({ page }) => {
    await page.goto("/news/sample-notice-with-an-attachment");
    const download = page.getByRole("link", {
      name: "Download the sample document (PDF) (opens in a new tab)",
    });
    await expect(download).toHaveAttribute(
      "href",
      "/downloads/sample-document.pdf",
    );
    await expect(download).toHaveAttribute("target", "_blank");
    await expect(download).toHaveAttribute("rel", "noopener noreferrer");
    // A PDF is not shown as a picture.
    await expect(page.locator("article img")).toHaveCount(0);
  });

  test("shows an image attachment under the text, with its label as alt text", async ({
    page,
  }) => {
    await page.goto("/news/sample-event-notice");
    const image = page.getByRole("img", { name: "Sample poster" });
    await expect(image).toBeVisible();
    await expect(
      page.getByRole("link", { name: /^Sample poster/ }),
    ).toHaveAttribute("href", "/downloads/sample-poster.png");
  });

  test("puts a table in a box that scrolls and can take focus", async ({
    page,
  }) => {
    await page.goto("/news/sample-notice-with-a-table");
    const region = page.getByRole("region", { name: "Table" });
    await expect(region.getByRole("table")).toBeVisible();
    await expect(region).toHaveAttribute("tabindex", "0");
  });

  test("an unknown, unpublished or future-dated slug is not found", async ({
    page,
  }) => {
    for (const slug of [
      "no-such-notice",
      "sample-unpublished-notice",
      "sample-future-notice",
      "page",
    ]) {
      const response = await page.goto(`/news/${slug}`);
      expect(response?.status(), slug).toBe(404);
    }
  });
});

test.describe("downloads", () => {
  test("groups documents under their categories, in order", async ({
    page,
  }) => {
    await page.goto("/downloads");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 2 })).toHaveText([
      "Sample forms",
      "Sample guidelines",
      "Sample reports",
      "Sample templates",
      "Sample policies",
    ]);
    await expect(
      main.getByRole("region", { name: "Sample forms" }).getByRole("listitem"),
    ).toHaveCount(3);
    await expect(main).not.toContainText("not published");
    await expect(main).not.toContainText("nothing published");
  });

  test("each document link names its file type and opens in a new tab", async ({
    page,
  }) => {
    await page.goto("/downloads");
    const link = page.getByRole("link", {
      name: "Sample document: a form (PDF, 1 KB) (opens in a new tab)",
    });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute(
      "href",
      "/downloads/sample-document.pdf",
    );

    // What is not known is left out.
    await expect(
      page.getByRole("link", {
        name: "Sample document: a form with no file size (PDF) (opens in a new tab)",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", {
        name: "Sample document: a guideline with no file type (opens in a new tab)",
      }),
    ).toBeVisible();
  });

  test("the sample document can be fetched", async ({ request }) => {
    const response = await request.get("/downloads/sample-document.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });

  test("with more than four categories, a jump list leads to each one", async ({
    page,
  }) => {
    await page.goto("/downloads");
    const jump = page.getByRole("navigation", { name: "Categories" });
    await expect(jump.getByRole("link")).toHaveCount(5);
    await jump.getByRole("link", { name: "Sample policies" }).click();
    await expect(page).toHaveURL(/\/downloads#category-5$/);
    await expect(
      page.getByRole("heading", { level: 2, name: "Sample policies" }),
    ).toBeInViewport();
  });
});
