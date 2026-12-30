// Metadata for the inner pages, read from the content (spec section 11.1).

import type { Metadata } from "next";
import type { Pages } from "@/content/types";
import { getContent } from "@/lib/data";
import { pageMetadata, realText } from "@/lib/seo";

/** The title, description, canonical address and share preview of one page. */
export async function innerPageMetadata(
  key: keyof Pages,
  path: string,
): Promise<Metadata> {
  const { pages, site } = await getContent();
  return pageMetadata({
    title: realText(pages[key].searchTitle) ?? pages[key].title,
    description: pages[key].description,
    path,
    siteName: site.name,
  });
}
