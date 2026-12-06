// The admin dashboard's reads and writes, run against PGlite with the real
// migrations (spec section 15), and the password hashing they rely on.

import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { applyMigrations } from "../../scripts/lib/migrations.mjs";
import {
  hashPassword,
  MAX_PASSWORD_LENGTH as SCRIPT_MAX,
  MIN_PASSWORD_LENGTH as SCRIPT_MIN,
  passwordProblem,
  UNUSABLE_HASH,
  verifyPassword,
} from "../../scripts/lib/password.mjs";
import { defaultContent } from "@/content/defaults";
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from "@/lib/admin/password-rules";
import { createAdminStore, type NoticeInput } from "@/lib/data/admin";
import { resolveContent } from "@/lib/data/content";
import { createSqlSource, type Sql } from "@/lib/data/sql";

const migrationsDir = join(process.cwd(), "db", "migrations");

async function open() {
  const pg = new PGlite();
  const db = {
    exec: async (text: string) => {
      await pg.exec(text);
    },
    query: async (text: string, params: unknown[]) =>
      (await pg.query(text, params)).rows as Record<string, unknown>[],
  };
  await applyMigrations(db, migrationsDir, () => {});
  const sql: Sql = (strings, ...values) =>
    db.query(
      strings.reduce(
        (text, part, index) =>
          text + part + (index < values.length ? `$${index + 1}` : ""),
        "",
      ),
      values,
    );
  return { db, sql };
}

const notice: NoticeInput = {
  title: "A new notice",
  category: "Notice",
  summary: "",
  body: "The text of the notice.",
  attachmentUrl: "",
  attachmentLabel: "",
  publishedAt: "2026-12-01T06:00:00.000Z",
  isPublished: false,
};

describe("passwords", () => {
  it("are stored as a hash that only the same password matches", async () => {
    const hash = await hashPassword("correct horse battery staple");
    expect(hash).toMatch(/^scrypt\$\d+\$\d+\$\d+\$[\w-]+\$[\w-]+$/);
    expect(hash).not.toContain("correct horse");
    expect(await verifyPassword("correct horse battery staple", hash)).toBe(
      true,
    );
    expect(await verifyPassword("correct horse battery stapl", hash)).toBe(
      false,
    );
  });

  it("give a different hash each time", async () => {
    const [first, second] = await Promise.all([
      hashPassword("the same password"),
      hashPassword("the same password"),
    ]);
    expect(first).not.toBe(second);
  });

  it("never match a stored value that cannot be read", async () => {
    expect(await verifyPassword("anything", "")).toBe(false);
    expect(await verifyPassword("anything", "plain text")).toBe(false);
    expect(await verifyPassword("anything", "scrypt$1$8$1$AAAA$AAAA")).toBe(
      false,
    );
    expect(await verifyPassword("anything", UNUSABLE_HASH)).toBe(false);
    expect(await verifyPassword("", UNUSABLE_HASH)).toBe(false);
  });

  it("must be long enough, and not absurdly long", () => {
    expect(passwordProblem("short")).toContain("at least 12");
    expect(passwordProblem("a".repeat(201))).toContain("at most 200");
    expect(passwordProblem("long enough now")).toBeNull();
  });

  it("have the same limits in the form as in the hashing code", () => {
    expect(MIN_PASSWORD_LENGTH).toBe(SCRIPT_MIN);
    expect(MAX_PASSWORD_LENGTH).toBe(SCRIPT_MAX);
  });
});

describe("accounts and sessions", () => {
  let sql: Sql;
  let userId: number;
  let clock = new Date("2026-12-01T09:00:00Z");
  const store = () => createAdminStore(sql, () => clock);

  beforeAll(async () => {
    ({ sql } = await open());
    const rows = await sql`
      insert into admin_users (email, name, username, password_hash)
      values ('Officer@Example.org', 'An Officer', 'officer', 'hash')
      returning id`;
    userId = Number(rows[0].id);
  });

  it("finds an account whatever the capitals in the address", async () => {
    const user = await store().findUserForSignIn("officer@example.ORG");
    expect(user).toMatchObject({
      id: userId,
      name: "An Officer",
      username: "officer",
      passwordHash: "hash",
      isActive: true,
    });
    expect(await store().findUserForSignIn("nobody@example.org")).toBeNull();
  });

  it("finds the same account by its username", async () => {
    expect((await store().findUserForSignIn("officer"))?.id).toBe(userId);
    expect((await store().findUserForSignIn("OFFICER"))?.id).toBe(userId);
    expect(await store().findUserForSignIn("office")).toBeNull();
    expect(await store().findUserForSignIn("")).toBeNull();
  });

  it("refuses a username that is taken, or that could pass for an address", async () => {
    const add = (email: string, username: string) =>
      sql`insert into admin_users (email, name, username, password_hash)
          values (${email}, 'Another', ${username}, 'hash')`;
    await expect(add("second@example.org", "officer")).rejects.toThrow();
    await expect(add("second@example.org", "a@b.org")).rejects.toThrow();
    await expect(add("second@example.org", "Officer2")).rejects.toThrow();
    await expect(add("second@example.org", "ab")).rejects.toThrow();
  });

  it("lets an account have no username", async () => {
    await sql`insert into admin_users (email, name, password_hash)
              values ('plain@example.org', 'No Username', 'hash')`;
    await sql`insert into admin_users (email, name, password_hash)
              values ('plain2@example.org', 'No Username Either', 'hash')`;
    expect(
      (await store().findUserForSignIn("plain@example.org"))?.username,
    ).toBeNull();
  });

  it("refuses a second account for the same address", async () => {
    await expect(
      sql`insert into admin_users (email, name, password_hash)
          values ('officer@example.org', 'Another', 'hash')`,
    ).rejects.toThrow();
  });

  it("finds a session by its token hash until it ends", async () => {
    const expires = new Date("2026-12-08T09:00:00Z");
    await store().createSession("hash-one", userId, expires);

    expect(await store().findSession("hash-one")).toEqual({
      id: userId,
      email: "Officer@Example.org",
      name: "An Officer",
    });
    expect(await store().findSession("another-hash")).toBeNull();

    clock = new Date("2026-12-08T09:00:01Z");
    expect(await store().findSession("hash-one")).toBeNull();
    clock = new Date("2026-12-01T09:00:00Z");
  });

  it("ends a session at sign-out", async () => {
    await store().createSession(
      "hash-two",
      userId,
      new Date("2026-12-08T09:00:00Z"),
    );
    await store().deleteSession("hash-two");
    expect(await store().findSession("hash-two")).toBeNull();
  });

  it("ends every other session when asked, and keeps the one named", async () => {
    const expires = new Date("2026-12-08T09:00:00Z");
    await store().createSession("this-browser", userId, expires);
    await store().createSession("that-browser", userId, expires);
    await store().deleteSessionsForUser(userId, "this-browser");
    expect(await store().findSession("this-browser")).not.toBeNull();
    expect(await store().findSession("that-browser")).toBeNull();
    expect(await store().findSession("hash-one")).toBeNull();
  });

  it("gives no session to an account that is switched off", async () => {
    await sql`update admin_users set is_active = false where id = ${userId}`;
    expect(await store().findSession("this-browser")).toBeNull();
    await sql`update admin_users set is_active = true where id = ${userId}`;
    expect(await store().findSession("this-browser")).not.toBeNull();
  });

  it("counts recent failed sign-ins by address and by network address", async () => {
    await store().recordAttempt("Guess@Example.org", "10.0.0.1", false);
    await store().recordAttempt("guess@example.org", "10.0.0.1", false);
    await store().recordAttempt("other@example.org", "10.0.0.1", false);
    await store().recordAttempt("guess@example.org", "10.0.0.2", true);
    // The attempts are stamped by the database's own clock.
    clock = new Date();

    expect(
      await store().recentFailures("guess@example.org", "10.0.0.1", 15),
    ).toEqual({ byEmail: 2, byIp: 3 });
    expect(
      await store().recentFailures("nobody@example.org", "10.0.0.9", 15),
    ).toEqual({ byEmail: 0, byIp: 0 });

    // Sixteen minutes on, they no longer count.
    clock = new Date(Date.now() + 16 * 60_000);
    expect(
      await store().recentFailures("guess@example.org", "10.0.0.1", 15),
    ).toEqual({ byEmail: 0, byIp: 0 });
    clock = new Date("2026-12-01T09:00:00Z");
  });

  it("changes a password", async () => {
    await store().setPassword(userId, "new-hash");
    expect(await store().passwordHashOf(userId)).toBe("new-hash");
    expect(await store().passwordHashOf(9999)).toBeNull();
  });
});

describe("notices in the dashboard", () => {
  let sql: Sql;
  const now = new Date("2026-12-01T09:00:00Z");
  const store = () => createAdminStore(sql, () => now);

  beforeAll(async () => {
    ({ sql } = await open());
  });

  it("lists every notice, with whether visitors can see it", async () => {
    const { id: draft } = await store().createNotice(notice);
    const { id: published } = await store().createNotice({
      ...notice,
      title: "A published notice",
      isPublished: true,
    });
    const { id: scheduled } = await store().createNotice({
      ...notice,
      title: "A scheduled notice",
      publishedAt: "2027-01-01T06:00:00.000Z",
      isPublished: true,
    });

    const statuses = Object.fromEntries(
      (await store().listNotices()).map((item) => [item.id, item.status]),
    );
    expect(statuses[draft]).toBe("draft");
    expect(statuses[published]).toBe("published");
    expect(statuses[scheduled]).toBe("scheduled");
  });

  it("makes the slug from the title, and keeps it when the title changes", async () => {
    const { id } = await store().createNotice({
      ...notice,
      title: "Election of officials 2027",
    });
    expect((await store().getNotice(id))?.slug).toBe(
      "election-of-officials-2027",
    );

    await store().updateNotice(id, {
      ...notice,
      title: "Election results",
      summary: "  A summary.  ",
    });
    const changed = await store().getNotice(id);
    expect(changed).toMatchObject({
      slug: "election-of-officials-2027",
      title: "Election results",
      summary: "A summary.",
      attachmentUrl: "",
    });
  });

  it("says so when the notice to change is not there", async () => {
    expect(await store().updateNotice(9999, notice)).toBe(false);
    expect(await store().getNotice(9999)).toBeNull();
  });

  it("deletes a hidden notice, and never a published one", async () => {
    const hidden = await store().createNotice(notice);
    const shown = await store().createNotice({ ...notice, isPublished: true });

    expect(await store().deleteNotice(shown.id)).toBe(false);
    expect(await store().getNotice(shown.id)).not.toBeNull();
    expect(await store().deleteNotice(hidden.id)).toBe(true);
    expect(await store().getNotice(hidden.id)).toBeNull();
  });
});

describe("downloads in the dashboard", () => {
  let sql: Sql;
  const store = () => createAdminStore(sql);

  beforeAll(async () => {
    ({ sql } = await open());
  });

  it("adds categories in order, and refuses a name that is taken", async () => {
    await store().createCategory("Reports", 20);
    await store().createCategory("Forms", 10);
    expect((await store().listCategories()).map((item) => item.name)).toEqual([
      "Forms",
      "Reports",
    ]);
    await expect(store().createCategory("Forms", 30)).rejects.toMatchObject({
      code: "23505",
    });
  });

  it("adds, changes and lists documents under their categories", async () => {
    const [forms] = await store().listCategories();
    const { id } = await store().createDownload({
      categoryId: forms.id,
      title: "Membership form",
      fileUrl: "/downloads/sample-document.pdf",
      fileType: "PDF",
      fileSizeKb: null,
      sortOrder: 10,
      isPublished: false,
    });

    expect(await store().getDownload(id)).toMatchObject({
      categoryName: "Forms",
      title: "Membership form",
      fileSizeKb: null,
      isPublished: false,
    });

    await store().updateDownload(id, {
      categoryId: forms.id,
      title: "Membership form 2027",
      fileUrl: "/downloads/sample-document.pdf",
      fileType: "",
      fileSizeKb: 240,
      sortOrder: 10,
      isPublished: true,
    });
    expect((await store().listDownloads())[0]).toMatchObject({
      title: "Membership form 2027",
      fileType: "",
      fileSizeKb: 240,
      isPublished: true,
    });
    expect((await store().listCategories())[0].documents).toBe(1);
  });

  it("deletes only an empty category and only a hidden document", async () => {
    const [forms, reports] = await store().listCategories();
    const [file] = await store().listDownloads();

    expect(await store().deleteCategory(forms.id)).toBe(false);
    expect(await store().deleteCategory(reports.id)).toBe(true);
    expect(await store().deleteDownload(file.id)).toBe(false);

    await store().updateDownload(file.id, {
      categoryId: file.categoryId,
      title: file.title,
      fileUrl: file.fileUrl,
      fileType: file.fileType,
      fileSizeKb: file.fileSizeKb,
      sortOrder: file.sortOrder,
      isPublished: false,
    });
    expect(await store().deleteDownload(file.id)).toBe(true);
    expect(await store().deleteCategory(forms.id)).toBe(true);
  });

  it("counts what is on the website and what is hidden", async () => {
    expect(await store().counts()).toEqual({
      // The three conference notices from migrations 002 and 005.
      noticesPublished: 3,
      noticesHidden: 0,
      downloadsPublished: 0,
      downloadsHidden: 0,
    });
  });
});

describe("page content in the dashboard", () => {
  let sql: Sql;
  let userId: number;
  const store = () => createAdminStore(sql);

  beforeAll(async () => {
    ({ sql } = await open());
    const rows = await sql`
      insert into admin_users (email, name, password_hash)
      values ('officer@example.org', 'An Officer', 'hash')
      returning id`;
    userId = Number(rows[0].id);
  });

  it("starts with nothing saved, so the site shows its built-in content", async () => {
    expect(await store().contentSaves()).toEqual({});
    expect(await store().storedDocument("home")).toBeUndefined();
    const stored = await createSqlSource(sql).storedContent();
    expect(resolveContent(stored)).toEqual(defaultContent);
  });

  it("saves a document, and the site then shows it", async () => {
    const footer = {
      featuredLinks: [],
      second: {
        heading: "For members",
        links: [{ label: "Membership", href: "/services#membership" }],
      },
    };
    await store().saveContent("footer", footer, userId);
    await store().saveContent(
      "footer",
      { ...footer, featuredLinks: [{ label: "News", href: "/news" }] },
      userId,
    );

    expect(await store().storedDocument("footer")).toMatchObject({
      featuredLinks: [{ label: "News", href: "/news" }],
    });
    expect((await store().contentSaves()).footer).toMatchObject({
      updatedBy: "An Officer",
    });

    const content = resolveContent(await createSqlSource(sql).storedContent());
    expect(content.footer.second.heading).toBe("For members");
    expect(content.footer.cta).toBeUndefined();
    // Every other document is still the built-in one.
    expect(content.home).toEqual(defaultContent.home);
  });

  it("passes over a saved document that no longer fits its schema", async () => {
    await sql`
      insert into site_content (key, data)
      values ('site', ${JSON.stringify({ name: "" })}::jsonb)`;
    const warnings: string[] = [];
    const content = resolveContent(
      await createSqlSource(sql).storedContent(),
      defaultContent,
      (message) => warnings.push(message),
    );
    expect(content.site).toEqual(defaultContent.site);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain('"site"');
  });

  it("refuses a document under a name it does not know", async () => {
    await expect(
      sql`insert into site_content (key, data) values ('other', '{}'::jsonb)`,
    ).rejects.toThrow();
  });
});

describe("a database without the admin tables", () => {
  it("has no saved content, and the site does not fail", async () => {
    const pg = new PGlite();
    const sql: Sql = async (strings, ...values) =>
      (
        await pg.query(
          strings.reduce(
            (text, part, index) =>
              text + part + (index < values.length ? `$${index + 1}` : ""),
            "",
          ),
          values,
        )
      ).rows as Record<string, unknown>[];
    expect(await createSqlSource(sql).storedContent()).toEqual({});
  });
});
