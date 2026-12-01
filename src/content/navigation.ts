import { about as aboutContent } from "./about";
import { pages } from "./pages";
import { services } from "./services";
import type { Footer, Link, NavItem } from "./types";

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

export const mainNav: NavItem[] = [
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
];

/** Up to four. */
export const quickLinks: Link[] = [allServices, news, downloads, contact];

export const footer: Footer = {
  cta: {
    label: "[[TODO: footer button label and where it goes]]",
    href: "/contact",
  },
  featuredLinks: [
    { label: "[[TODO: footer featured link 1 and where it goes]]", href: "/" },
    { label: "[[TODO: footer featured link 2 and where it goes]]", href: "/" },
    { label: "[[TODO: footer featured link 3 and where it goes]]", href: "/" },
  ],
  columns: [
    {
      heading: "Quick links",
      links: [home, about, allServices, news, downloads, contact],
    },
    {
      heading: "[[TODO: heading of the second footer list]]",
      links: [
        { label: "[[TODO: footer link 1 and where it goes]]", href: "/" },
        { label: "[[TODO: footer link 2 and where it goes]]", href: "/" },
        { label: "[[TODO: footer link 3 and where it goes]]", href: "/" },
      ],
    },
  ],
};
