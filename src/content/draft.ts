/**
 * Marks wording that Claude drafted and KENDSA has not approved yet. It returns
 * the text unchanged, so the page shows it as written.
 *
 * `npm run content:check` counts every call and fails while any is left. When
 * the client approves a line, take the wrapper off. When the client sends its
 * own wording, replace the whole call.
 *
 * A draft says only what the client's own material or public sources support.
 * It never gives a person's name, a number, a founding date, an address, a
 * legal status or a quotation: those are stand-ins until the client supplies
 * them.
 */
export function draft(text: string): string {
  return text;
}
