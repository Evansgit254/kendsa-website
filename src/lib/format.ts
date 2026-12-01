// Formatting helpers: dates, phone links, file details and excerpts.

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Africa/Nairobi",
});

/** Formats a date as "4 Dec 2026", in Nairobi time. */
export function formatDate(value: string | Date): string {
  const parts = dateFormat.formatToParts(new Date(value));
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "";
  // Built from parts so that every runtime gives the same result: some write
  // "Sept" and some add a full stop.
  return `${part("day")} ${part("month").slice(0, 3)} ${part("year")}`;
}

/** The year in Nairobi, for the copyright line. */
export function nairobiYear(value: Date): number {
  return Number(
    new Intl.DateTimeFormat("en-GB", {
      year: "numeric",
      timeZone: "Africa/Nairobi",
    }).format(value),
  );
}

/** Turns a phone number as displayed into a tel: link. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** "PDF, 240 KB", "PDF" or "240 KB", depending on what is known. */
export function fileDetails(
  type: string | null,
  sizeKb: number | null,
): string | null {
  const parts: string[] = [];
  if (type?.trim()) parts.push(type.trim().toUpperCase());
  if (sizeKb !== null && sizeKb > 0) {
    parts.push(
      sizeKb >= 1024
        ? `${(sizeKb / 1024).toFixed(1).replace(/\.0$/, "")} MB`
        : `${sizeKb} KB`,
    );
  }
  return parts.length > 0 ? parts.join(", ") : null;
}

/** Strips Markdown down to plain text on one line. */
export function markdownToText(markdown: string): string {
  return (
    markdown
      // fenced code markers and HTML tags
      .replace(/```[^\n]*\n?/g, "")
      .replace(/<[^>]+>/g, "")
      // images and links keep their text
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      // table divider rows, then cell bars
      .replace(/^\s*\|?[\s:|-]*-[\s:|-]*\|?\s*$/gm, "")
      .replace(/\|/g, " ")
      // markers at the start of a line: headings, quotes, lists
      .replace(/^\s{0,3}(#{1,6}\s+|>\s?|[-*+]\s+|\d+[.)]\s+)/gm, "")
      // emphasis and inline code
      .replace(/(\*\*|__|\*|_|~~|`)/g, "")
      .replace(/\s+/g, " ")
      .trim()
  );
}

/**
 * The first `limit` characters of some text, cut at a word boundary, with an
 * ellipsis when anything was cut.
 */
export function truncate(text: string, limit = 160): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit + 1);
  const lastSpace = cut.lastIndexOf(" ");
  const kept = (
    lastSpace > 0 ? cut.slice(0, lastSpace) : text.slice(0, limit)
  ).replace(/[\s.,;:!?–—-]+$/, "");
  return `${kept}…`;
}

/** A notice's excerpt: its summary, or the start of its body as plain text. */
export function excerpt(summary: string | null, body: string): string {
  const own = summary?.trim();
  return own ? own : truncate(markdownToText(body));
}

/** True when an attachment address points at an image. */
export function isImageUrl(url: string): boolean {
  return /\.(avif|gif|jpe?g|png|webp)$/i.test(url.split(/[?#]/)[0]);
}

// Nairobi is three hours ahead of UTC all year, with no daylight saving.
const NAIROBI_OFFSET_MS = 3 * 60 * 60 * 1000;

/** A date as "2026-12-01T09:00" in Nairobi time, for a date-and-time field. */
export function toNairobiInput(value: string | Date): string {
  return new Date(new Date(value).getTime() + NAIROBI_OFFSET_MS)
    .toISOString()
    .slice(0, 16);
}

/**
 * The ISO date and time for what a date-and-time field holds, read as Nairobi
 * time. Null when it is not a date.
 */
export function fromNairobiInput(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const date = new Date(`${value}:00+03:00`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** A date and time as "4 Dec 2026, 09:00", in Nairobi time. */
export function formatDateTime(value: string | Date): string {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Nairobi",
  }).format(new Date(value));
  return `${formatDate(value)}, ${time}`;
}
