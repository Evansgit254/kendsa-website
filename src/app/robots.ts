import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexingAllowed } from "@/lib/seo";

// Until launch day this tells every crawler to stay out (spec section 11.4).
// After it, crawlers may fetch every page. The search page and the style guide
// keep themselves out of search results with their own noindex instruction,
// which a crawler can only read if it is allowed to fetch the page.
export default function robots(): MetadataRoute.Robots {
  if (!isIndexingAllowed()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    // The admin dashboard is nothing a crawler needs to fetch.
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
