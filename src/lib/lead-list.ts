export type LeadList = {
  /** The opening lines, as Markdown. Empty when the list comes first. */
  lead: string;
  items: { title: string; text: string }[];
};

/**
 * Reads a body written as an opening line and a list whose entries each
 * start with a title in bold:
 *
 *     We wanted a catalyst to:
 *
 *     - **Unify the Tribe:** Breaking silos.
 *     - **Ignite Ambition:** Turning students into innovators.
 *
 * About Us shows such a body as a row of cards. Any other body gives null and
 * is shown as running text.
 */
export function leadList(markdown: string): LeadList | null {
  const lines = markdown
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const first = lines.findIndex((line) => /^[-*] /.test(line));
  if (first < 0) return null;

  const lead = lines.slice(0, first);
  // A heading, a quotation or a table before the list is not an opening line.
  if (lead.some((line) => /^[#>|]/.test(line))) return null;

  const items = [];
  for (const line of lines.slice(first)) {
    const match = /^[-*] \*\*(.+?)\*\*:?\s*(.*)$/.exec(line);
    if (!match) return null;
    items.push({
      title: match[1].replace(/:$/, "").trim(),
      text: match[2].trim(),
    });
  }
  if (items.length < 2) return null;

  return { lead: lead.join(" "), items };
}
