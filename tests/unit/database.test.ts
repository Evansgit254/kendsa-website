// Runs the real migrations, the seed file and the real queries against
// PGlite, a Postgres that runs inside the test process. This checks the SQL
// without needing a database server.

import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import {
  sampleDownloadCategories,
  sampleDownloads,
  sampleNotices,
} from "../../db/sample-data";
import {
  applyMigrations,
  listMigrations,
} from "../../scripts/lib/migrations.mjs";
import { createMemorySource } from "@/lib/data/memory";
import { createSqlSource, type Sql } from "@/lib/data/sql";

const migrationsDir = join(process.cwd(), "db", "migrations");

function open() {
  const pg = new PGlite();
  const db = {
    exec: async (text: string) => {
      await pg.exec(text);
    },
    query: async (text: string, params: unknown[]) =>
      (await pg.query(text, params)).rows as Record<string, unknown>[],
  };
  // The same shape as the Neon driver: each ${value} becomes $1, $2, ...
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

async function insertNotice(
  sql: Sql,
  fields: { title: string; slug?: string },
): Promise<string> {
  const rows =
    fields.slug === undefined
      ? await sql`insert into notices (title, body) values (${fields.title}, 'Body') returning slug`
      : await sql`insert into notices (title, body, slug) values (${fields.title}, 'Body', ${fields.slug}) returning slug`;
  return String(rows[0].slug);
}

// Two of these tests start a Postgres of their own, and the first one to do
// so in a run also waits while PGlite loads. On a slow machine, such as the
// one that runs CI, that takes longer than the five seconds a test is given
// unless it says otherwise, so the tests here are given thirty.
describe("migrations", { timeout: 30_000 }, () => {
  it("are numbered files, in order", () => {
    expect(listMigrations(migrationsDir)).toEqual([
      "001_init.sql",
      "002_conference_notices.sql",
      "003_admin.sql",
      "004_admin_usernames.sql",
      "005_registration_notice.sql",
    ]);
  });

  it("apply once, and not again", async () => {
    const { db } = open();
    const log: string[] = [];
    const first = await applyMigrations(db, migrationsDir, (line: string) =>
      log.push(line),
    );
    const second = await applyMigrations(db, migrationsDir, () => {});

    expect(first).toEqual([
      "001_init.sql",
      "002_conference_notices.sql",
      "003_admin.sql",
      "004_admin_usernames.sql",
      "005_registration_notice.sql",
    ]);
    expect(second).toEqual([]);
    expect(log).toHaveLength(5);
    const recorded = await db.query(
      "select name from schema_migrations order by name",
      [],
    );
    expect(recorded.map((row) => row.name)).toEqual(first);
  });

  it("leave nothing behind when a file fails", async () => {
    const { db } = open();
    const dir = mkdtempSync(join(tmpdir(), "migrations-"));
    writeFileSync(join(dir, "001_good.sql"), "create table good (id int);");
    writeFileSync(
      join(dir, "002_bad.sql"),
      "create table half (id int); select * from no_such_table;",
    );

    await expect(applyMigrations(db, dir, () => {})).rejects.toThrow(
      /Migration 002_bad\.sql failed/,
    );
    const tables = await db.query(
      "select table_name from information_schema.tables where table_name in ('good', 'half')",
      [],
    );
    expect(tables.map((row) => row.table_name)).toEqual(["good"]);
    const recorded = await db.query("select name from schema_migrations", []);
    expect(recorded.map((row) => row.name)).toEqual(["001_good.sql"]);
  });
});

describe("the conference notices in migrations 002 and 005", () => {
  it("match spec section 7.2, are published, and list the newest first", async () => {
    const { db, sql } = open();
    await applyMigrations(db, migrationsDir, () => {});

    const rows = await sql`
      select slug, title, category, summary, body, is_published
      from notices order by published_at desc`;
    expect(rows.map((row) => row.slug)).toEqual([
      "conference-registration-2027",
      "call-for-abstracts-2027",
      "conference-theme-2027",
    ]);
    for (const row of rows) {
      const sample = sampleNotices.find((item) => item.slug === row.slug);
      expect(row.title).toBe(sample?.title);
      expect(row.summary).toBe(sample?.summary);
      expect(row.body).toBe(sample?.body);
      expect(row.category).toBe("Conference");
      expect(row.is_published).toBe(true);
    }
  });

  it("do not contain payment details", () => {
    for (const file of [
      "002_conference_notices.sql",
      "005_registration_notice.sql",
    ]) {
      const text = readFileSync(join(migrationsDir, file), "utf8");
      // An account, paybill or till number would be a run of five or more digits.
      expect(text.replace(/0733 973 038/g, "")).not.toMatch(/\d{5,}/);
      expect(text.toLowerCase()).not.toContain("paybill");
    }
  });
});

describe("the slug trigger", () => {
  let sql: Sql;

  beforeAll(async () => {
    const opened = open();
    sql = opened.sql;
    const dir = mkdtempSync(join(tmpdir(), "init-only-"));
    writeFileSync(
      join(dir, "001_init.sql"),
      readFileSync(join(migrationsDir, "001_init.sql"), "utf8"),
    );
    await applyMigrations(opened.db, dir, () => {});
  });

  it("fills an empty slug from the title, in lowercase with hyphens", async () => {
    expect(
      await insertNotice(sql, { title: "Office Closure: 24 & 25 December!" }),
    ).toBe("office-closure-24-25-december");
    expect(await insertNotice(sql, { title: "Blank slug", slug: "" })).toBe(
      "blank-slug",
    );
  });

  it("adds a number when the slug is taken", async () => {
    expect(await insertNotice(sql, { title: "Same title" })).toBe("same-title");
    expect(await insertNotice(sql, { title: "Same title" })).toBe(
      "same-title-2",
    );
    expect(await insertNotice(sql, { title: "Same title" })).toBe(
      "same-title-3",
    );
  });

  it("never produces the reserved slug", async () => {
    expect(await insertNotice(sql, { title: "Page" })).toBe("page-2");
  });

  it("copes with a title that has no letters or numbers", async () => {
    expect(await insertNotice(sql, { title: "!!!" })).toBe("notice");
  });

  it("keeps a slug that is given", async () => {
    expect(
      await insertNotice(sql, { title: "Anything", slug: "chosen-slug" }),
    ).toBe("chosen-slug");
  });

  it("refuses the slug page, and a badly formed slug", async () => {
    await expect(
      insertNotice(sql, { title: "Anything", slug: "page" }),
    ).rejects.toThrow(/reserved/);
    await expect(
      insertNotice(sql, { title: "Anything", slug: "Not A Slug" }),
    ).rejects.toThrow(/notices_slug_format/);
  });

  it("never changes a slug that is already set", async () => {
    const slug = await insertNotice(sql, { title: "First title" });
    await sql`update notices set title = 'A new title' where slug = ${slug}`;
    await sql`update notices set slug = '' where slug = ${slug}`;
    const rows =
      await sql`select slug from notices where title = 'A new title'`;
    expect(rows[0].slug).toBe("first-title");
  });

  it("stamps updated_at on every change", async () => {
    const slug = await insertNotice(sql, { title: "Stamped" });
    await sql`update notices set updated_at = '2000-01-01', created_at = '2000-01-01' where slug = ${slug}`;
    const rows =
      await sql`select updated_at, created_at from notices where slug = ${slug}`;
    const updated = new Date(rows[0].updated_at as Date).getFullYear();
    expect(updated).toBeGreaterThan(2000);
    expect(new Date(rows[0].created_at as Date).getFullYear()).toBe(2000);
  });
});

describe("the database queries give the same answers as the sample data", () => {
  const { db, sql } = open();
  const fromDatabase = createSqlSource(sql);
  const fromSamples = createMemorySource({
    notices: sampleNotices,
    downloadCategories: sampleDownloadCategories,
    downloads: sampleDownloads,
  });

  beforeAll(async () => {
    await applyMigrations(db, migrationsDir, () => {});
    const seed = readFileSync(join(process.cwd(), "db", "seed.sql"), "utf8");
    await db.exec(seed);
    // Running the seed twice must add nothing.
    await db.exec(seed);
    // The migrations date the three real notices "now". Give them the sample
    // data's dates, so that the two sources can be compared exactly.
    for (const slug of [
      "conference-theme-2027",
      "call-for-abstracts-2027",
      "conference-registration-2027",
    ]) {
      const sample = sampleNotices.find((row) => row.slug === slug);
      await sql`update notices set published_at = ${sample?.published_at} where slug = ${slug}`;
    }
  });

  it("holds every sample row once", async () => {
    const notices = await sql`select count(*)::int as n from notices`;
    const categories =
      await sql`select count(*)::int as n from download_categories`;
    const downloads = await sql`select count(*)::int as n from downloads`;
    expect(notices[0].n).toBe(sampleNotices.length);
    expect(categories[0].n).toBe(sampleDownloadCategories.length);
    expect(downloads[0].n).toBe(sampleDownloads.length);
  });

  it("latest notices", async () => {
    expect(await fromDatabase.latestNotices(3)).toEqual(
      await fromSamples.latestNotices(3),
    );
  });

  it("every page of the list, and a page past the end", async () => {
    for (const page of [1, 2, 3]) {
      expect(await fromDatabase.noticesPage(page, 10)).toEqual(
        await fromSamples.noticesPage(page, 10),
      );
    }
  });

  it("every notice with its neighbours, and the hidden ones", async () => {
    for (const row of sampleNotices) {
      const actual = await fromDatabase.noticeBySlug(row.slug);
      const expected = await fromSamples.noticeBySlug(row.slug);
      if (expected === null) {
        expect(actual).toBeNull();
        continue;
      }
      // The database stamps its own time of change.
      expect({ ...actual?.notice, updatedAt: "" }).toEqual({
        ...expected.notice,
        updatedAt: "",
      });
      expect(actual?.previous).toEqual(expected.previous);
      expect(actual?.next).toEqual(expected.next);
    }
    expect(await fromDatabase.noticeBySlug("no-such-notice")).toBeNull();
  });

  it("the slugs for the sitemap", async () => {
    const actual = await fromDatabase.allNoticeSlugs();
    const expected = await fromSamples.allNoticeSlugs();
    expect(actual.map((item) => item.slug)).toEqual(
      expected.map((item) => item.slug),
    );
  });

  it("downloads grouped by category", async () => {
    expect(await fromDatabase.downloadsByCategory()).toEqual(
      await fromSamples.downloadsByCategory(),
    );
  });

  it("search for notices", async () => {
    for (const query of ["abstracts", "Kisii theme", "table", "zebra"]) {
      const actual = await fromDatabase.searchNotices(query);
      const expected = await fromSamples.searchNotices(query);
      expect(actual.map((item) => item.slug).sort()).toEqual(
        expected.map((item) => item.slug).sort(),
      );
    }
    const best = await fromDatabase.searchNotices("abstracts");
    expect(best[0].slug).toBe("call-for-abstracts-2027");
  });

  it("search for documents", async () => {
    for (const query of ["guideline", "form", "not published", "zebra"]) {
      expect(await fromDatabase.searchDownloads(query)).toEqual(
        await fromSamples.searchDownloads(query),
      );
    }
  });

  it("search never fails on awkward input", async () => {
    const awkward = [
      `%`,
      `_`,
      `'`,
      `"unclosed`,
      `"; DROP TABLE notices; --`,
      `a OR b AND -c`,
      `the`,
      `((((`,
      `\\`,
    ];
    for (const query of awkward) {
      await expect(fromDatabase.searchNotices(query)).resolves.toBeInstanceOf(
        Array,
      );
      await expect(fromDatabase.searchDownloads(query)).resolves.toBeInstanceOf(
        Array,
      );
    }
    const stillThere = await sql`select count(*)::int as n from notices`;
    expect(stillThere[0].n).toBe(sampleNotices.length);
  });
});
