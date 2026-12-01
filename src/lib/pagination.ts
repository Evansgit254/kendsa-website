// The arithmetic behind page lists (spec section 6.4).

export const NOTICES_PER_PAGE = 10;

/** How many pages a list of `total` items needs. An empty list has one page. */
export function pageCount(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / pageSize));
}

/**
 * Reads a page number from a URL segment. Only plain whole numbers from 1 up
 * count: "2" is page 2, while "02", "2.0", "-1" and "two" are not pages.
 */
export function parsePageParam(value: string): number | null {
  if (!/^[1-9]\d{0,5}$/.test(value)) return null;
  return Number(value);
}

export type PaginationItem = number | "gap";

/**
 * The page numbers to show: the first page, the last page, the current page
 * and one either side of it. A longer run in between collapses into a gap.
 */
export function paginationItems(
  current: number,
  total: number,
): PaginationItem[] {
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  const pages = [...wanted]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const items: PaginationItem[] = [];
  let previous = 0;
  for (const page of pages) {
    if (page - previous === 2) items.push(page - 1);
    else if (page - previous > 2) items.push("gap");
    items.push(page);
    previous = page;
  }
  return items;
}

/** The address of a page of the notices list. Page 1 is the list itself. */
export function noticesPageHref(page: number): string {
  return page <= 1 ? "/news" : `/news/page/${page}`;
}
