import type { MetadataRoute } from "next";
import { getAllNoticeSlugs } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

// The six pages and every published notice (spec section 11.3). The search
// page and the style guide are left out: they are never indexed.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notices = await getAllNoticeSlugs();
  const pages = ["/", "/about", "/services", "/news", "/downloads", "/contact"];

  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...notices.map((notice) => ({
      url: absoluteUrl(`/news/${notice.slug}`),
      lastModified: notice.updatedAt,
    })),
  ];
}
