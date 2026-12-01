// The plain types the rest of the site works with. Nothing outside
// src/lib/data/ sees a database row.

import type { ContentKey } from "@/content/types";

/** A notice as it appears in a list: the home page, the listing and search. */
export type NoticeListItem = {
  slug: string;
  title: string;
  category: string;
  /** ISO date and time. */
  publishedAt: string;
  /** The summary, or the start of the body as plain text. */
  excerpt: string;
};

/** A whole notice, for its own page. */
export type Notice = NoticeListItem & {
  /** Markdown. */
  body: string;
  attachmentUrl: string | null;
  attachmentLabel: string | null;
  /** ISO date and time of the last change. */
  updatedAt: string;
};

export type NoticeNeighbour = { slug: string; title: string };

export type NoticeWithNeighbours = {
  notice: Notice;
  /** The notice published just before this one, if any. */
  previous: NoticeNeighbour | null;
  /** The notice published just after this one, if any. */
  next: NoticeNeighbour | null;
};

export type NoticesPage = {
  items: NoticeListItem[];
  /** How many published notices there are in all. */
  total: number;
};

export type NoticeSlug = { slug: string; updatedAt: string };

export type DownloadFile = {
  id: number;
  title: string;
  url: string;
  /** "PDF", "DOCX" and so on, when known. */
  fileType: string | null;
  fileSizeKb: number | null;
};

export type DownloadGroup = {
  id: number;
  name: string;
  files: DownloadFile[];
};

export type DownloadSearchResult = DownloadFile & { category: string };

/**
 * The content documents saved in the admin dashboard, as stored. A document
 * that has not been saved is missing. Nothing here has been checked yet.
 */
export type StoredContent = Partial<Record<ContentKey, unknown>>;

/** Where the data comes from: the database, or the sample rows without one. */
export interface DataSource {
  storedContent(): Promise<StoredContent>;
  latestNotices(limit: number): Promise<NoticeListItem[]>;
  noticesPage(page: number, pageSize: number): Promise<NoticesPage>;
  noticeBySlug(slug: string): Promise<NoticeWithNeighbours | null>;
  allNoticeSlugs(): Promise<NoticeSlug[]>;
  downloadsByCategory(): Promise<DownloadGroup[]>;
  searchNotices(query: string): Promise<NoticeListItem[]>;
  searchDownloads(query: string): Promise<DownloadSearchResult[]>;
}

/** The most results a search returns in each group (spec section 6.7). */
export const SEARCH_LIMIT = 20;
