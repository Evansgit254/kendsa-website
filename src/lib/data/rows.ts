// Database rows, and their mapping to the site's own types. The database
// driver gives big integers as text and dates as Date objects, while the
// sample rows hold numbers and ISO strings, so both are accepted.

import { excerpt } from "@/lib/format";
import type {
  DownloadFile,
  Notice,
  NoticeListItem,
  NoticeNeighbour,
} from "./types";

export type NoticeRow = {
  id: number | string;
  slug: string;
  title: string;
  category: string;
  summary: string | null;
  body: string;
  attachment_url: string | null;
  attachment_label: string | null;
  published_at: string | Date;
  is_published: boolean;
  updated_at?: string | Date;
};

export type DownloadCategoryRow = {
  id: number | string;
  name: string;
  sort_order: number;
};

export type DownloadRow = {
  id: number | string;
  category_id: number | string;
  title: string;
  file_url: string;
  file_type: string | null;
  file_size_kb: number | null;
  sort_order: number;
  is_published: boolean;
};

function toIso(value: string | Date): string {
  return new Date(value).toISOString();
}

function emptyToNull(value: string | null): string | null {
  return value?.trim() ? value.trim() : null;
}

type NoticeListRow = Pick<
  NoticeRow,
  "slug" | "title" | "category" | "summary" | "body" | "published_at"
>;

export function toNoticeListItem(row: NoticeListRow): NoticeListItem {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    publishedAt: toIso(row.published_at),
    excerpt: excerpt(row.summary, row.body),
  };
}

export function toNotice(row: Omit<NoticeRow, "id" | "is_published">): Notice {
  return {
    ...toNoticeListItem(row),
    body: row.body,
    attachmentUrl: emptyToNull(row.attachment_url),
    attachmentLabel: emptyToNull(row.attachment_label),
    updatedAt: toIso(row.updated_at ?? row.published_at),
  };
}

export function toNeighbour(
  row: Pick<NoticeRow, "slug" | "title"> | null | undefined,
): NoticeNeighbour | null {
  return row ? { slug: row.slug, title: row.title } : null;
}

type DownloadFileRow = Pick<
  DownloadRow,
  "id" | "title" | "file_url" | "file_type" | "file_size_kb"
>;

export function toDownloadFile(row: DownloadFileRow): DownloadFile {
  return {
    id: Number(row.id),
    title: row.title,
    url: row.file_url,
    fileType: emptyToNull(row.file_type),
    fileSizeKb: row.file_size_kb === null ? null : Number(row.file_size_kb),
  };
}
