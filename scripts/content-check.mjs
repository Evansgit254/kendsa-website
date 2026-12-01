// Lists everything in src/content/ that is not yet the client's own, and exits
// with an error if there is any. Run it with `npm run content:check`. It must
// pass before launch.
//
// Three things count (spec section 7.3):
//   - text the client has not supplied, written as a TODO marker in double
//     square brackets
//   - images that still point at a file under /placeholders
//   - wording that Claude drafted and the client has not approved, wrapped in
//     a call to draft() from src/content/draft.ts

import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const TEXT_PLACEHOLDER = /\[\[TODO:.*?(?:\]\]|$)/g;
const IMAGE_PLACEHOLDER = /\/placeholders\/[^"'`\s)]+/g;
// A call to draft(), but not the line that defines the function.
const DRAFT = /(?<!function )\bdraft\(/g;
const DRAFT_PREVIEW_LENGTH = 70;

/**
 * The start of a draft's wording, to show which draft a line holds. Prettier
 * moves a long draft's text to the line after the call.
 *
 * @param {string} rest What follows `draft(` on its line.
 * @param {string | undefined} nextLine
 */
function draftPreview(rest, nextLine) {
  const source = rest.trim() || (nextLine ?? "").trim();
  const quote = source[0];
  if (!quote || !"\"'`".includes(quote)) {
    return source.slice(0, DRAFT_PREVIEW_LENGTH);
  }
  // A text that runs over several lines has no closing quote on this one.
  const close = source.indexOf(quote, 1);
  return source
    .slice(1, close === -1 ? undefined : close)
    .slice(0, DRAFT_PREVIEW_LENGTH);
}

/**
 * Finds the placeholders and drafts in one file's text.
 *
 * @param {string} text
 * @returns {{ line: number; kind: "text" | "image" | "draft"; match: string }[]}
 */
export function findPlaceholders(text) {
  const found = [];
  const lines = text.split("\n");
  lines.forEach((content, index) => {
    for (const match of content.matchAll(TEXT_PLACEHOLDER)) {
      found.push({ line: index + 1, kind: "text", match: match[0] });
    }
    for (const match of content.matchAll(IMAGE_PLACEHOLDER)) {
      found.push({ line: index + 1, kind: "image", match: match[0] });
    }
    for (const match of content.matchAll(DRAFT)) {
      const rest = content.slice(match.index + match[0].length);
      found.push({
        line: index + 1,
        kind: "draft",
        match: draftPreview(rest, lines[index + 1]),
      });
    }
  });
  return found;
}

/**
 * @param {number} count
 * @param {string} one
 * @param {string} many
 */
function counted(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

/**
 * @param {string} dir
 * @returns {string[]}
 */
function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

function main() {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const contentDir = join(root, "src", "content");

  const labels = { text: "", image: "placeholder image ", draft: "draft  " };
  let placeholders = 0;
  let drafts = 0;
  for (const file of filesUnder(contentDir).sort()) {
    for (const item of findPlaceholders(readFileSync(file, "utf8"))) {
      if (item.kind === "draft") drafts += 1;
      else placeholders += 1;
      const where = `${relative(root, file)}:${item.line}`;
      console.log(`${where}  ${labels[item.kind]}${item.match}`);
    }
  }

  if (placeholders + drafts > 0) {
    const parts = [];
    if (placeholders > 0) {
      parts.push(counted(placeholders, "placeholder", "placeholders"));
    }
    if (drafts > 0) {
      parts.push(
        `${counted(drafts, "draft", "drafts")} the client has not approved`,
      );
    }
    console.error(`\nLeft in src/content/: ${parts.join(", and ")}.`);
    process.exit(1);
  }
  console.log("No placeholders or drafts are left in src/content/.");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
