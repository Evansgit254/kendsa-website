// Turns what is stored in the database into the content the pages use (spec
// section 15.4).

import { defaultContent } from "@/content/defaults";
import { checkContent } from "@/content/schema";
import { contentKeys, type Content, type ContentKey } from "@/content/types";
import type { StoredContent } from "./types";

/**
 * Each document comes from the database when it has been saved there and still
 * fits the schema, and from its content file otherwise. A stored document that
 * no longer fits is reported and passed over, so a page never fails on it.
 */
export function resolveContent(
  stored: StoredContent,
  defaults: Content = defaultContent,
  warn: (message: string) => void = console.warn,
): Content {
  const content: Content = { ...defaults };
  for (const key of contentKeys) {
    if (stored[key] === undefined) continue;
    const result = checkContent(key, stored[key]);
    if (result.ok) {
      setDocument(content, key, result.value);
    } else {
      warn(
        `The saved "${key}" content does not fit its schema, so the built-in version is shown. Problems: ${Object.keys(
          result.errors,
        ).join(", ")}`,
      );
    }
  }
  return content;
}

function setDocument<K extends ContentKey>(
  content: Content,
  key: K,
  value: Content[K],
) {
  content[key] = value;
}
