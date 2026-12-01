// The index of pages for site search (spec section 6.7). It is built from the
// page content: each page's title and description, and each service's title
// and summary. Notices and documents are searched in the database instead.

import type { Content, PageText, Service } from "@/content/types";

export type PageEntry = {
  title: string;
  /** The line of context shown under the title. */
  description: string;
  href: string;
};

type IndexSource = {
  home: { title: string; description: string };
  pages: Record<string, PageText>;
  services: Service[];
};

const pageRoutes: Record<string, string> = {
  about: "/about",
  services: "/services",
  news: "/news",
  downloads: "/downloads",
  contact: "/contact",
};

/** What the index is built from, taken from the page content. */
export function indexSource({
  site,
  pages,
  services,
}: Pick<Content, "site" | "pages" | "services">): IndexSource {
  return {
    home: { title: site.name, description: site.description },
    pages,
    services,
  };
}

/** Every entry the page search looks through. The search page is left out. */
export function buildPageIndex(source: IndexSource): PageEntry[] {
  return [
    { ...source.home, href: "/" },
    ...Object.entries(pageRoutes).flatMap(([key, href]) => {
      const page = source.pages[key];
      return page
        ? [{ title: page.title, description: page.description, href }]
        : [];
    }),
    ...source.services.map((service) => ({
      title: service.title,
      description: service.summary,
      href: `/services#${service.slug}`,
    })),
  ];
}

/**
 * The entries that hold every word of the query, in the title or the
 * description. A match in the title comes before a match in the description.
 */
export function searchPages(query: string, index: PageEntry[]): PageEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return index
    .flatMap((entry) => {
      const title = entry.title.toLowerCase();
      const all = `${title} ${entry.description.toLowerCase()}`;
      if (!words.every((word) => all.includes(word))) return [];
      const inTitle = words.filter((word) => title.includes(word)).length;
      return [{ entry, inTitle }];
    })
    .sort((a, b) => b.inTitle - a.inTitle)
    .map(({ entry }) => entry);
}
