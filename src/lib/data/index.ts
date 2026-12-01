// The only code that reads notices and downloads (spec section 8.3). Pages
// call these functions and never touch a query or a row.
//
// Every function here is cached and refreshed in the background, so a change
// in the database shows on the site within about 10 minutes with no redeploy
// (spec section 8.4). The "content" lifetime is set in next.config.ts.

import { cacheLife } from "next/cache";
import {
  sampleDownloadCategories,
  sampleDownloads,
  sampleNotices,
} from "../../../db/sample-data";
import { createMemorySource } from "./memory";
import type {
  DataSource,
  DownloadGroup,
  NoticeListItem,
  NoticeSlug,
  NoticesPage,
  NoticeWithNeighbours,
} from "./types";

export type * from "./types";

let warned = false;

/** Until Phase 4 connects the database, everything comes from the sample rows. */
function source(): DataSource {
  if (!warned) {
    warned = true;
    console.warn(
      "No database is connected, so the site is showing the sample data in db/sample-data.ts.",
    );
  }
  return createMemorySource({
    notices: sampleNotices,
    downloadCategories: sampleDownloadCategories,
    downloads: sampleDownloads,
  });
}

/** The newest published notices, for the home page. */
export async function getLatestNotices(
  limit: number,
): Promise<NoticeListItem[]> {
  "use cache";
  cacheLife("content");
  return source().latestNotices(limit);
}

/** One page of the notices list, with the total count. */
export async function getNoticesPage(
  page: number,
  pageSize: number,
): Promise<NoticesPage> {
  "use cache";
  cacheLife("content");
  return source().noticesPage(page, pageSize);
}

/** One notice with its neighbours, or null when there is none to show. */
export async function getNoticeBySlug(
  slug: string,
): Promise<NoticeWithNeighbours | null> {
  "use cache";
  cacheLife("content");
  return source().noticeBySlug(slug);
}

/** Every published notice's slug, for the sitemap and for prerendering. */
export async function getAllNoticeSlugs(): Promise<NoticeSlug[]> {
  "use cache";
  cacheLife("content");
  return source().allNoticeSlugs();
}

/** The download categories in order, each with its published documents. */
export async function getDownloadsByCategory(): Promise<DownloadGroup[]> {
  "use cache";
  cacheLife("content");
  return source().downloadsByCategory();
}
