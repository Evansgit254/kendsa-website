// A data source that works on rows held in memory. It backs the sample data
// that the site shows when no database is connected (spec section 8.5), and
// follows the same rules as the database queries in sql.ts.

import { markdownToText } from "@/lib/format";
import {
  toDownloadFile,
  toNeighbour,
  toNotice,
  toNoticeListItem,
  type DownloadCategoryRow,
  type DownloadRow,
  type NoticeRow,
} from "./rows";
import { SEARCH_LIMIT, type DataSource } from "./types";

export type MemoryData = {
  notices: NoticeRow[];
  downloadCategories: DownloadCategoryRow[];
  downloads: DownloadRow[];
};

const time = (value: string | Date) => new Date(value).getTime();

/** Lower-case words of a query. Every one must be found for a row to match. */
function wordsOf(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

export function createMemorySource(
  data: MemoryData,
  now: () => Date = () => new Date(),
): DataSource {
  /** Published, not dated in the future, newest first, then by id. */
  function visibleNotices(): NoticeRow[] {
    const cutoff = now().getTime();
    return data.notices
      .filter((row) => row.is_published && time(row.published_at) <= cutoff)
      .sort(
        (a, b) =>
          time(b.published_at) - time(a.published_at) ||
          Number(b.id) - Number(a.id),
      );
  }

  return {
    // Nothing is saved without a database, so every document is built in.
    async storedContent() {
      return {};
    },

    async latestNotices(limit) {
      return visibleNotices().slice(0, limit).map(toNoticeListItem);
    },

    async noticesPage(page, pageSize) {
      const all = visibleNotices();
      const start = (page - 1) * pageSize;
      return {
        items: all.slice(start, start + pageSize).map(toNoticeListItem),
        total: all.length,
      };
    },

    async noticeBySlug(slug) {
      const all = visibleNotices();
      const index = all.findIndex((row) => row.slug === slug);
      if (index === -1) return null;
      return {
        notice: toNotice(all[index]),
        // The list is newest first, so the one before in time comes after.
        previous: toNeighbour(all[index + 1]),
        next: toNeighbour(all[index - 1]),
      };
    },

    async allNoticeSlugs() {
      return visibleNotices().map((row) => ({
        slug: row.slug,
        updatedAt: new Date(row.updated_at ?? row.published_at).toISOString(),
      }));
    },

    async downloadsByCategory() {
      return [...data.downloadCategories]
        .sort(
          (a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name),
        )
        .map((category) => ({
          id: Number(category.id),
          name: category.name,
          files: data.downloads
            .filter(
              (row) =>
                row.is_published &&
                Number(row.category_id) === Number(category.id),
            )
            .sort(
              (a, b) =>
                a.sort_order - b.sort_order || a.title.localeCompare(b.title),
            )
            .map(toDownloadFile),
        }))
        .filter((group) => group.files.length > 0);
    },

    async searchNotices(query) {
      const words = wordsOf(query);
      if (words.length === 0) return [];

      // Best match first: a title match beats a summary match, which beats a
      // body match. Equal matches keep their newest-first order.
      const scored = visibleNotices().flatMap((row) => {
        const title = row.title.toLowerCase();
        const summary = (row.summary ?? "").toLowerCase();
        const body = markdownToText(row.body).toLowerCase();
        const everything = `${title} ${summary} ${body}`;
        if (!words.every((word) => everything.includes(word))) return [];

        const score = words.reduce(
          (sum, word) =>
            sum +
            (title.includes(word) ? 4 : 0) +
            (summary.includes(word) ? 2 : 0) +
            (body.includes(word) ? 1 : 0),
          0,
        );
        return [{ row, score }];
      });

      return scored
        .sort((a, b) => b.score - a.score)
        .slice(0, SEARCH_LIMIT)
        .map(({ row }) => toNoticeListItem(row));
    },

    async searchDownloads(query) {
      const needle = query.toLowerCase();
      if (!needle) return [];
      const categoryNames = new Map(
        data.downloadCategories.map((row) => [Number(row.id), row.name]),
      );

      return data.downloads
        .filter(
          (row) => row.is_published && row.title.toLowerCase().includes(needle),
        )
        .sort((a, b) => a.title.localeCompare(b.title))
        .slice(0, SEARCH_LIMIT)
        .map((row) => ({
          ...toDownloadFile(row),
          category: categoryNames.get(Number(row.category_id)) ?? "",
        }));
    },
  };
}
