// The database queries (spec sections 8.2 and 8.3). Every value reaches the
// database as a parameter. Rows are mapped to the site's own types before
// they leave this file.
//
// What visitors can see:
//   - a notice, when is_published is true and published_at is not in the future
//   - a download, when is_published is true
// Notices are ordered newest first by published_at, then by id.

import {
  toDownloadFile,
  toNeighbour,
  toNotice,
  toNoticeListItem,
  type DownloadRow,
  type NoticeRow,
} from "./rows";
import { contentKeys, type ContentKey } from "@/content/types";
import {
  SEARCH_LIMIT,
  type DataSource,
  type DownloadGroup,
  type StoredContent,
} from "./types";

/**
 * A tagged-template query function, as the Neon driver provides: each ${value}
 * becomes a numbered parameter.
 */
export type Sql = (
  strings: TemplateStringsArray,
  ...values: unknown[]
) => Promise<Record<string, unknown>[]>;

type NoticeWithNeighbourRow = NoticeRow & {
  previous_slug: string | null;
  previous_title: string | null;
  next_slug: string | null;
  next_title: string | null;
};

type DownloadWithCategoryRow = DownloadRow & {
  category_name: string;
};

/** The Postgres code for a table that does not exist. */
const UNDEFINED_TABLE = "42P01";

export function createSqlSource(sql: Sql): DataSource {
  return {
    async storedContent() {
      let rows: Record<string, unknown>[];
      try {
        rows = await sql`select key, data from site_content`;
      } catch (error) {
        // A database that has not had migration 003 yet has no saved content.
        // The site then shows its built-in content instead of failing.
        if ((error as { code?: string }).code !== UNDEFINED_TABLE) throw error;
        return {};
      }
      const stored: StoredContent = {};
      for (const row of rows) {
        const key = String(row.key);
        if (contentKeys.includes(key as ContentKey)) {
          stored[key as ContentKey] = row.data;
        }
      }
      return stored;
    },

    async latestNotices(limit) {
      const rows = await sql`
        select slug, title, category, summary, body, published_at
        from notices
        where is_published and published_at <= now()
        order by published_at desc, id desc
        limit ${limit}`;
      return (rows as NoticeRow[]).map(toNoticeListItem);
    },

    async noticesPage(page, pageSize) {
      const offset = (page - 1) * pageSize;
      const [rows, counts] = await Promise.all([
        sql`
          select slug, title, category, summary, body, published_at
          from notices
          where is_published and published_at <= now()
          order by published_at desc, id desc
          limit ${pageSize} offset ${offset}`,
        sql`
          select count(*)::int as total
          from notices
          where is_published and published_at <= now()`,
      ]);
      return {
        items: (rows as NoticeRow[]).map(toNoticeListItem),
        total: Number(counts[0]?.total ?? 0),
      };
    },

    async noticeBySlug(slug) {
      // The neighbours are worked out over the notices a visitor can see, in
      // list order: the row before is the newer notice, the row after the older.
      const rows = await sql`
        select *
        from (
          select id, slug, title, category, summary, body, attachment_url,
                 attachment_label, published_at, is_published, updated_at,
                 lag(slug) over newest_first as next_slug,
                 lag(title) over newest_first as next_title,
                 lead(slug) over newest_first as previous_slug,
                 lead(title) over newest_first as previous_title
          from notices
          where is_published and published_at <= now()
          window newest_first as (order by published_at desc, id desc)
        ) visible
        where slug = ${slug}`;

      const row = rows[0] as NoticeWithNeighbourRow | undefined;
      if (!row) return null;

      return {
        notice: toNotice(row),
        previous: toNeighbour(
          row.previous_slug && row.previous_title
            ? { slug: row.previous_slug, title: row.previous_title }
            : null,
        ),
        next: toNeighbour(
          row.next_slug && row.next_title
            ? { slug: row.next_slug, title: row.next_title }
            : null,
        ),
      };
    },

    async allNoticeSlugs() {
      const rows = await sql`
        select slug, updated_at
        from notices
        where is_published and published_at <= now()
        order by published_at desc, id desc`;
      return rows.map((row) => ({
        slug: String(row.slug),
        updatedAt: new Date(row.updated_at as string | Date).toISOString(),
      }));
    },

    async downloadsByCategory() {
      const rows = await sql`
        select d.id, d.category_id, d.title, d.file_url, d.file_type,
               d.file_size_kb, c.name as category_name
        from downloads d
        join download_categories c on c.id = d.category_id
        where d.is_published
        order by c.sort_order, c.name, d.sort_order, d.title`;

      const groups: DownloadGroup[] = [];
      for (const row of rows as DownloadWithCategoryRow[]) {
        const id = Number(row.category_id);
        let group = groups.at(-1);
        if (!group || group.id !== id) {
          group = { id, name: row.category_name, files: [] };
          groups.push(group);
        }
        group.files.push(toDownloadFile(row));
      }
      return groups;
    },

    async searchNotices(query) {
      // websearch_to_tsquery accepts anything a visitor can type and never
      // raises a syntax error.
      const rows = await sql`
        select n.slug, n.title, n.category, n.summary, n.body, n.published_at
        from notices n, websearch_to_tsquery('english', ${query}) as q
        where n.is_published and n.published_at <= now() and n.search @@ q
        order by ts_rank(n.search, q) desc, n.published_at desc, n.id desc
        limit ${SEARCH_LIMIT}`;
      return (rows as NoticeRow[]).map(toNoticeListItem);
    },

    async searchDownloads(query) {
      // position() matches the text as typed, so % and _ have no special meaning.
      const rows = await sql`
        select d.id, d.category_id, d.title, d.file_url, d.file_type,
               d.file_size_kb, c.name as category_name
        from downloads d
        join download_categories c on c.id = d.category_id
        where d.is_published
          and position(lower(${query}) in lower(d.title)) > 0
        order by d.title, d.id
        limit ${SEARCH_LIMIT}`;
      return (rows as DownloadWithCategoryRow[]).map((row) => ({
        ...toDownloadFile(row),
        category: row.category_name,
      }));
    },
  };
}
