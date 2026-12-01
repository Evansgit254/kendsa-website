import { about as aboutContent } from "./about";
import { draft } from "./draft";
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
  cta: { label: draft("Become a member"), href: "/services#membership" },
  featuredLinks: [
    { label: draft("Conference 2027"), href: "/news/conference-theme-2027" },
    {
      label: draft("Call for abstracts"),
      href: "/news/call-for-abstracts-2027",
    },
    { label: draft("Mentorship"), href: "/services#mentorship" },
  ],
  columns: [
    {
      heading: "Quick links",
      links: [home, about, allServices, news, downloads, contact],
    },
    {
      heading: draft("For students"),
      links: [
        { label: draft("Membership"), href: "/services#membership" },
        {
          label: draft("Annual Scientific Conference"),
          href: "/services#annual-conference",
        },
        {
          label: draft("Training and Workshops"),
          href: "/services#training",
        },
      ],
    },
  ],
};
