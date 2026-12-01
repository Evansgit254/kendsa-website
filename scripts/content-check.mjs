// Lists every placeholder left in src/content/ and exits with an error if there
// are any. Run it with `npm run content:check`. It must pass before launch.
//
// Two kinds of placeholder count (spec section 7.3):
//   - text the client has not supplied, written as a TODO marker in double
//     square brackets
//   - images that still point at a file under /placeholders

import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const TEXT_PLACEHOLDER = /\[\[TODO:.*?(?:\]\]|$)/g;
const IMAGE_PLACEHOLDER = /\/placeholders\/[^"'`\s)]+/g;

/**
 * Finds the placeholders in one file's text.
 *
 * @param {string} text
 * @returns {{ line: number; kind: "text" | "image"; match: string }[]}
 */
export function findPlaceholders(text) {
  const found = [];
  text.split("\n").forEach((content, index) => {
    for (const match of content.matchAll(TEXT_PLACEHOLDER)) {
      found.push({ line: index + 1, kind: "text", match: match[0] });
    }
    for (const match of content.matchAll(IMAGE_PLACEHOLDER)) {
      found.push({ line: index + 1, kind: "image", match: match[0] });
    }
  });
  return found;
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

  let total = 0;
  for (const file of filesUnder(contentDir).sort()) {
    for (const item of findPlaceholders(readFileSync(file, "utf8"))) {
      total += 1;
      const where = `${relative(root, file)}:${item.line}`;
      const label = item.kind === "image" ? "placeholder image " : "";
      console.log(`${where}  ${label}${item.match}`);
    }
  }

  if (total > 0) {
    const noun = total === 1 ? "placeholder is" : "placeholders are";
    console.error(`\n${total} ${noun} left in src/content/.`);
    process.exit(1);
  }
  console.log("No placeholders are left in src/content/.");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
