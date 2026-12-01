import type { Content, Footer, Link, NavItem } from "./types";

export type Navigation = {
  mainNav: NavItem[];
  /** Up to four. */
  quickLinks: Link[];
  footer: Footer;
};

/**
 * The main navigation, the quick links and the footer's lists, worked out from
 * the content (spec sections 5.3, 5.4 and 5.6). The labels are the pages' own
 * titles, so a page that is renamed is renamed everywhere.
 */
export function buildNavigation({
  pages,
  services,
  about: aboutContent,
  footer,
}: Pick<Content, "pages" | "services" | "about" | "footer">): Navigation {
  const home: Link = { label: "Home", href: "/" };
  const about: Link = { label: pages.about.title, href: "/about" };
  const allServices: Link = { label: pages.services.title, href: "/services" };
  const news: Link = { label: pages.news.title, href: "/news" };
  const downloads: Link = { label: pages.downloads.title, href: "/downloads" };
  const contact: Link = { label: pages.contact.title, href: "/contact" };

  // A link to a part of the About page only shows while that part has content.
  const hasHistory = aboutContent.sections.some(
    (section) => section.id === "history" && section.body.trim() !== "",
  );

  return {
    mainNav: [
      home,
      {
        label: about.label,
        children: [
          { label: "Who We Are", href: "/about" },
          ...(hasHistory ? [{ label: "History", href: "/about#history" }] : []),
          contact,
        ],
      },
      {
        label: allServices.label,
        children: [
          ...services.map((service) => ({
            label: service.title,
            href: `/services#${service.slug}`,
          })),
          { label: "All Services", href: "/services" },
        ],
      },
      news,
      downloads,
    ],
    quickLinks: [allServices, news, downloads, contact],
    footer: {
      cta: footer.cta,
      featuredLinks: footer.featuredLinks,
      columns: [
        {
          heading: "Quick links",
          links: [home, about, allServices, news, downloads, contact],
        },
        footer.second,
      ],
    },
  };
}
