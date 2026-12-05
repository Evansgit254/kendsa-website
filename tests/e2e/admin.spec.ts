import { expect, test, type Page } from "@playwright/test";
import { expectNoSeriousViolations, gotoInTheme, themes } from "./helpers";
import { testOfficer } from "./officer";

// These tests change notices, documents and page content in the throwaway
// database, so they run one after another, and after the public site's tests.
test.describe.configure({ mode: "serial" });

const adminRoutes = [
  "/admin",
  "/admin/notices",
  "/admin/notices/new",
  "/admin/downloads",
  "/admin/content",
  "/admin/content/home",
  "/admin/account",
];

/**
 * A problem reported by a form. Next.js has an alert region of its own on
 * every page, so the wording is what picks this one out.
 */
function problem(page: Page, wording: string) {
  return page.getByRole("alert").filter({ hasText: wording });
}

async function signIn(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Email address").fill(testOfficer.email);
  await page.getByLabel("Password").fill(testOfficer.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

test.describe("signing in", () => {
  for (const route of adminRoutes) {
    test(`${route} sends a visitor who is not signed in to the sign-in page`, async ({
      page,
    }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/\/admin\/login$/);
      await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
    });
  }

  for (const route of adminRoutes) {
    test(`${route} answers a request with no session with a redirect and nothing else`, async ({
      request,
    }) => {
      const response = await request.get(route, { maxRedirects: 0 });
      expect(response.status()).toBe(307);
      expect(response.headers().location).toMatch(/\/admin\/login$/);
    });

    test(`${route} shows nothing of the dashboard to a made-up session`, async ({
      request,
    }) => {
      const response = await request.get(route, {
        headers: { cookie: "kendsa_admin_session=made-up-token" },
        maxRedirects: 0,
      });
      const body = await response.text();
      // The page's own title is in the answer, as it is for any page. Nothing
      // from inside the dashboard is: not its bar, its lists or its forms.
      for (const wording of [
        "Sign out",
        "Signed in as",
        testOfficer.name,
        "Welcome,",
        "Sample notice",
        "Add category",
        "Built-in draft",
        'name="title"',
        'name="data"',
        'name="current"',
      ]) {
        expect(body, wording).not.toContain(wording);
      }
      expect(body).toContain("/admin/login");
    });
  }

  test("the sign-in page is never indexed", async ({ page }) => {
    await page.goto("/admin/login");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });

  test("a wrong password and an unknown address get the same answer", async ({
    page,
  }) => {
    const answer = problem(page, "do not match");

    await page.goto("/admin/login");
    await page.getByLabel("Email address").fill(testOfficer.email);
    await page.getByLabel("Password").fill("not the password");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(answer).toBeVisible();
    const wrongPassword = await answer.textContent();

    await page.getByLabel("Email address").fill("nobody@example.org");
    await page.getByLabel("Password").fill("not the password");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(answer).toBeVisible();
    expect(await answer.textContent()).toBe(wrongPassword);

    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login$/);
  });

  test("the session cookie cannot be read by scripts and goes only to the dashboard", async ({
    page,
    context,
  }) => {
    await signIn(page);
    await expect(
      page.getByRole("heading", { name: `Welcome, ${testOfficer.name}` }),
    ).toBeVisible();

    const cookie = (await context.cookies()).find((item) =>
      item.name.includes("admin"),
    );
    expect(cookie).toMatchObject({
      httpOnly: true,
      path: "/admin",
      sameSite: "Lax",
    });
    expect(await page.evaluate(() => document.cookie)).not.toContain("admin");
  });

  test("an officer can sign in with a username in place of the email address", async ({
    page,
  }) => {
    await page.goto("/admin/login");
    // Capitals in what is typed make no difference.
    await page
      .getByLabel("Email address or username")
      .fill(testOfficer.username.toUpperCase());
    await page.getByLabel("Password").fill(testOfficer.password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/admin$/);
    await expect(
      page.getByRole("heading", { name: `Welcome, ${testOfficer.name}` }),
    ).toBeVisible();
  });

  test("signing out ends the session", async ({ page }) => {
    await signIn(page);
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/admin\/login$/);
    await page.goto("/admin/notices");
    await expect(page).toHaveURL(/\/admin\/login$/);
  });
});

test.describe("notices", () => {
  const title = "Dashboard test notice";
  const newTitle = "Dashboard test notice, renamed";

  test("a notice added in the dashboard shows on the website at once", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/notices/new");
    await page.getByLabel("Title").fill(title);
    await page.getByLabel("Summary").fill("Added by the end-to-end tests.");
    await page
      .getByLabel("Text", { exact: false })
      .fill("## A heading\n\nThe first paragraph of the test notice.");
    await page.getByLabel("Published").check();
    await page.getByRole("button", { name: "Add notice" }).click();

    await expect(page).toHaveURL(/\/admin\/notices\/\d+\?done=added$/);
    await expect(page.getByText("The notice is added.")).toBeVisible();
    // The saved text is shown as visitors will see it.
    await expect(
      page.getByRole("heading", { name: "A heading", level: 2 }),
    ).toBeVisible();

    await page.goto("/news");
    const first = page
      .getByRole("list", { name: "News & Notices" })
      .getByRole("listitem")
      .first();
    // The lead card also has a "Read notice" link that carries the title.
    await expect(
      first.getByRole("link", { name: title, exact: true }),
    ).toBeVisible();

    await page.goto("/news/dashboard-test-notice");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  });

  test("a change to a notice shows at once, and its address stays the same", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/notices");
    await page.getByRole("link", { name: title }).click();
    await page.getByLabel("Title").fill(newTitle);
    await page.getByRole("button", { name: "Save" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "Saved." }),
    ).toBeVisible();

    await page.goto("/news/dashboard-test-notice");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(newTitle);
  });

  test("a notice with a mistake is not saved, and what was typed is kept", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/notices/new");
    await page.getByLabel("Title").fill("A notice with a bad link");
    await page.getByLabel("Text", { exact: false }).fill("Some text.");
    await page.getByLabel("Link to the file").fill("javascript:alert(1)");
    await page.getByRole("button", { name: "Add notice" }).click();

    await expect(problem(page, "need attention")).toBeVisible();
    await expect(page.getByLabel("Link to the file")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(page.getByLabel("Title")).toHaveValue(
      "A notice with a bad link",
    );
    await expect(page).toHaveURL(/\/admin\/notices\/new$/);
  });

  test("a notice that is taken down leaves the website, and can then be deleted", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/notices");
    await page.getByRole("link", { name: newTitle }).click();

    // A published notice cannot be deleted.
    await expect(page.getByRole("button", { name: "Delete" })).toHaveCount(0);

    await page.getByLabel("Published").uncheck();
    await page.getByRole("button", { name: "Save" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "Saved." }),
    ).toBeVisible();

    const response = await page.goto("/news/dashboard-test-notice");
    expect(response?.status()).toBe(404);
    await page.goto("/news");
    await expect(page.getByRole("link", { name: newTitle })).toHaveCount(0);

    await page.goto("/admin/notices");
    await page.getByRole("link", { name: newTitle }).click();
    await page.getByLabel("Yes, delete this notice for good").check();
    await page.getByRole("button", { name: "Delete" }).click();
    await expect(page).toHaveURL(/\/admin\/notices\?done=deleted$/);
    await expect(page.getByRole("link", { name: newTitle })).toHaveCount(0);
  });
});

test.describe("downloads", () => {
  test("a category and a document added in the dashboard show on the website", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/downloads");
    await page
      .getByLabel("Name of the new category")
      .fill("Dashboard test forms");
    await page.getByRole("button", { name: "Add category" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "Category added." }),
    ).toBeVisible();

    await page.goto("/admin/downloads/new");
    await page.getByLabel("Title").fill("Dashboard test document");
    await page
      .getByLabel("Category")
      .selectOption({ label: "Dashboard test forms" });
    await page
      .getByLabel("Link to the file")
      .fill("/downloads/sample-document.pdf");
    await page.getByLabel("Published").check();
    await page.getByRole("button", { name: "Add document" }).click();
    await expect(page.getByText("The document is added.")).toBeVisible();

    await page.goto("/downloads");
    await expect(
      page.getByRole("heading", { name: "Dashboard test forms" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Dashboard test document/ }),
    ).toBeVisible();
  });

  test("a second category cannot take a name that is in use", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/downloads");
    await page
      .getByLabel("Name of the new category")
      .fill("Dashboard test forms");
    await page.getByRole("button", { name: "Add category" }).click();
    await expect(
      page.getByText("Another category already has this name."),
    ).toBeVisible();
  });
});

test.describe("page content", () => {
  const headline = "A headline saved in the dashboard";

  test("a part that was never saved starts from the built-in wording", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/content");
    await expect(page.getByText("Built-in draft")).toHaveCount(6);
    await page.goto("/admin/content/home");
    await expect(page.getByText("has not been saved here yet")).toBeVisible();
    await expect(page.getByLabel("Headline")).not.toHaveValue("");
  });

  test("a save with a mistake is refused, and the field is marked", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/content/home");
    await page.getByLabel("Headline").fill("");
    await page
      .getByRole("group", { name: "First button" })
      .getByLabel("Goes to")
      .fill("javascript:alert(1)");
    await page.getByRole("button", { name: "Save" }).click();

    await expect(problem(page, "2 fields need attention")).toBeVisible();
    await expect(page.getByLabel("Headline")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await page.goto("/admin/content");
    await expect(page.getByText("Built-in draft")).toHaveCount(6);
  });

  test("a change saved in the dashboard shows on the website at once", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/content/home");
    await page.getByLabel("Headline").fill(headline);
    await page.getByRole("button", { name: "Save" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "Saved." }),
    ).toBeVisible();

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(headline);

    await page.goto("/admin/content");
    await expect(page.getByText("Built-in draft")).toHaveCount(5);
    await expect(page.getByText(`by ${testOfficer.name}`)).toBeVisible();
  });

  test("an entry can be added to a list and shows on the website", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/content/about");
    const functions = page.getByRole("group", { name: "Functions" });
    await functions.getByRole("button", { name: "Add function" }).click();
    await functions
      .getByLabel("Function")
      .last()
      .fill("A function added in the dashboard");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "Saved." }),
    ).toBeVisible();

    await page.goto("/about");
    await expect(
      page.getByText("A function added in the dashboard"),
    ).toBeVisible();
  });

  test("renaming a page renames it in the menu", async ({ page }) => {
    await signIn(page);
    await page.goto("/admin/content/pages");
    await page
      .getByRole("group", { name: "Downloads" })
      .getByLabel("Title")
      .fill("Documents");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "Saved." }),
    ).toBeVisible();

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await expect(
      page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: "Documents" }),
    ).toBeVisible();
    await page.goto("/downloads");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Documents",
    );
  });
});

test.describe("account", () => {
  test("a password is not changed without the current one", async ({
    page,
  }) => {
    await signIn(page);
    await page.goto("/admin/account");
    await page.getByLabel("Current password").fill("not the password");
    await page
      .getByLabel("New password", { exact: false })
      .first()
      .fill("a brand new long password");
    await page
      .getByLabel("New password again")
      .fill("a brand new long password");
    await page.getByRole("button", { name: "Change password" }).click();
    await expect(
      page.getByText("This is not your current password."),
    ).toBeVisible();
  });
});

test.describe("accessibility and layout", () => {
  for (const theme of themes) {
    test(`the sign-in page has no serious accessibility issue, ${theme} theme`, async ({
      page,
    }) => {
      await gotoInTheme(page, "/admin/login", theme);
      await expectNoSeriousViolations(page);
    });

    for (const route of adminRoutes) {
      test(`${route} has no serious accessibility issue, ${theme} theme`, async ({
        page,
      }) => {
        await signIn(page);
        await gotoInTheme(page, route, theme);
        await expectNoSeriousViolations(page);
      });
    }
  }

  for (const route of ["/admin/login", ...adminRoutes]) {
    test(`${route} does not scroll sideways at 360px`, async ({ page }) => {
      await signIn(page);
      await page.setViewportSize({ width: 360, height: 740 });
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

// Last, because it locks a made-up address out for the rest of the run.
test.describe("guessing passwords", () => {
  /** Sends the sign-in form and waits for the server's answer to it. */
  async function attempt(page: Page, password: string) {
    await page.getByLabel("Email address").fill("guessed@example.org");
    await page.getByLabel("Password").fill(password);
    await Promise.all([
      page.waitForResponse(
        (response) => response.request().method() === "POST",
      ),
      page.getByRole("button", { name: "Sign in" }).click(),
    ]);
  }

  test("sign-in is refused after five failed attempts for one address", async ({
    page,
  }) => {
    await page.goto("/admin/login");
    for (let count = 1; count <= 5; count += 1) {
      await attempt(page, `guess number ${count}`);
      await expect(problem(page, "do not match")).toBeVisible();
    }
    await attempt(page, "one more guess");
    await expect(problem(page, "too many failed")).toBeVisible();
  });
});
