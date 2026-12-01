// Site search helpers (spec section 6.7).

export const MAX_QUERY_LENGTH = 80;
export const MIN_QUERY_LENGTH = 2;

/**
 * Tidies what a visitor typed: one string, trimmed, with runs of white space
 * closed up, and no longer than 80 characters.
 */
export function cleanQuery(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_QUERY_LENGTH)
    .trim();
}

/** True when a query is long enough to search for. */
export function isSearchable(query: string): boolean {
  return query.length >= MIN_QUERY_LENGTH;
}
