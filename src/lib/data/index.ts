// The only code that reads notices, downloads and page content for the public
// site (spec section 8.3). Pages call these functions and never touch a query
// or a row.
//
// Every function here is cached and refreshed in the background, so a change
// in the database shows on the site within about 10 minutes with no redeploy
// (spec section 8.4). The "content" lifetime is set in next.config.ts. A save
// in the admin dashboard marks the data as out of date at once (spec section
// 15.5), which is what the tags are for.

import { cacheLife, cacheTag } from "next/cache";
import type { Content } from "@/content/types";
import {
  sampleDownloadCategories,
  sampleDownloads,
  sampleNotices,
} from "../../../db/sample-data";
import { getSql } from "../db";
import {
  hasDatabase,
  isLaunchedWithoutDatabase,
  MISSING_DATABASE_MESSAGE,
} from "../env";
import { resolveContent } from "./content";
import { createMemorySource } from "./memory";
import { createSqlSource } from "./sql";
import { CONTENT_TAG, DOWNLOADS_TAG, NOTICES_TAG } from "./tags";
import type {
  DataSource,
  DownloadGroup,
  DownloadSearchResult,
  NoticeListItem,
  NoticeSlug,
  NoticesPage,
  NoticeWithNeighbours,
} from "./types";

export type * from "./types";

let warned = false;

/**
 * The database when DATABASE_URL is set. Without it, the sample rows, so that
 * the site can be built and reviewed before the database exists (spec section
 * 8.5). A launched site refuses to fall back to samples.
 */
function source(): DataSource {
  if (hasDatabase()) return createSqlSource(getSql());

  if (isLaunchedWithoutDatabase()) throw new Error(MISSING_DATABASE_MESSAGE);

  if (!warned) {
    warned = true;
    console.warn(
      "No database is connected, so the site is showing the sample data in db/sample-data.ts and its built-in content.",
    );
  }
  return createMemorySource({
    notices: sampleNotices,
    downloadCategories: sampleDownloadCategories,
    downloads: sampleDownloads,
  });
}

/**
 * The wording, links and image IDs of every page: each document as saved in
 * the admin dashboard, or its built-in version (spec section 15.4).
 */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheLife("content");
  cacheTag(CONTENT_TAG);
  return resolveContent(await source().storedContent());
}

/** The newest published notices, for the home page. */
export async function getLatestNotices(
  limit: number,
): Promise<NoticeListItem[]> {
  "use cache";
  cacheLife("content");
  cacheTag(NOTICES_TAG);
  return source().latestNotices(limit);
}

/** One page of the notices list, with the total count. */
export async function getNoticesPage(
  page: number,
  pageSize: number,
): Promise<NoticesPage> {
  "use cache";
  cacheLife("content");
  cacheTag(NOTICES_TAG);
  return source().noticesPage(page, pageSize);
}

/** One notice with its neighbours, or null when there is none to show. */
export async function getNoticeBySlug(
  slug: string,
): Promise<NoticeWithNeighbours | null> {
  "use cache";
  cacheLife("content");
  cacheTag(NOTICES_TAG);
  return source().noticeBySlug(slug);
}

/** Every published notice's slug, for the sitemap and for prerendering. */
export async function getAllNoticeSlugs(): Promise<NoticeSlug[]> {
  "use cache";
  cacheLife("content");
  cacheTag(NOTICES_TAG);
  return source().allNoticeSlugs();
}

/** The download categories in order, each with its published documents. */
export async function getDownloadsByCategory(): Promise<DownloadGroup[]> {
  "use cache";
  cacheLife("content");
  cacheTag(DOWNLOADS_TAG);
  return source().downloadsByCategory();
}

// Search runs on every request and is not cached (spec section 8.4). The page
// that calls these waits for the request first, with `connection()`.

/** Published notices that match a query, best match first, up to 20. */
export async function searchNotices(query: string): Promise<NoticeListItem[]> {
  return source().searchNotices(query);
}

/** Published documents whose title holds the query, up to 20. */
export async function searchDownloads(
  query: string,
): Promise<DownloadSearchResult[]> {
  return source().searchDownloads(query);
}
