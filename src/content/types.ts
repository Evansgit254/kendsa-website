// The shapes of the content files. They follow spec section 7. If a shape
// changes here, update that section in the same commit.

/** A site path, a full URL, a mailto: link or a tel: link. */
export type Link = { label: string; href: string };

/** A Cloudinary public ID, or a path under /placeholders. */
export type Img = { id: string; alt: string };

export type SocialPlatform =
  "facebook" | "x" | "instagram" | "linkedin" | "youtube" | "tiktok";

export type Site = {
  /** Full name of the organisation. */
  name: string;
  /** Short name or acronym, used in page titles. */
  shortName: string;
  tagline: string;
  /** One sentence, used by search engines and the footer. */
  description: string;
  /** One or two. */
  phones: string[];
  email: string;
  /** One entry per line. */
  physicalAddress: string[];
  postalAddress: string;
  hours?: string;
  /** Google Maps link. */
  mapUrl: string;
  mapImage: Img;
  socials: { platform: SocialPlatform; href: string }[];
};

export type NavItem = Link | { label: string; children: Link[] };

export type Footer = {
  /** Left out when the client wants no button. */
  cta?: Link;
  /** Up to 3. */
  featuredLinks: Link[];
  columns: [
    { heading: string; links: Link[] },
    { heading: string; links: Link[] },
  ];
};

/** The text every inner page needs for its header, metadata and search. */
export type PageText = {
  /** The H1, the breadcrumb label and the first part of the page title. */
  title: string;
  /** One line under the H1. */
  intro?: string;
  /** One sentence for search engines, share previews and site search. */
  description: string;
};

export type Pages = {
  about: PageText;
  services: PageText;
  news: PageText;
  downloads: PageText;
  contact: PageText;
  search: PageText;
};

export type Home = {
  hero: {
    headline: string;
    intro: string;
    primary: Link;
    secondary: Link;
    image: Img;
  };
  band: { lineOne: string; lineTwo: string; image: Img };
  callout: { heading: string; text: string; link: Link } | null;
  servicesHeading: string;
  trust: {
    heading: string;
    cards: { title: string; text: string; link: Link }[];
  };
  noticesHeading: string;
  featured: {
    heading: string;
    items: {
      label: string;
      title: string;
      subtitle?: string;
      text: string;
      links: Link[];
    }[];
  } | null;
  values: {
    heading: string;
    image: Img;
    caption: string;
    cards: { title: string; text: string }[];
    link: Link;
  };
  cta: { heading: string; text: string; buttonLabel: string };
};

export type Service = {
  slug: string;
  title: string;
  /** One line, for the home grid and search. */
  summary: string;
  /** Markdown. */
  description: string;
  points?: string[];
  link?: Link;
};

export type About = {
  /** Markdown. */
  intro: string;
  /** History and mandate. Each body is Markdown. */
  sections: { id: string; heading: string; body: string }[];
  functions?: string[];
  statements: { vision?: string; mission?: string; goal?: string };
  values?: { label: string; text: string }[];
  leadership?: { name: string; title: string; image: Img }[];
};

/**
 * The part of the footer that is content. Its first list of links is worked
 * out from the pages, so it is not here.
 */
export type FooterContent = {
  cta?: Link;
  /** Up to 3. */
  featuredLinks: Link[];
  second: { heading: string; links: Link[] };
};

/**
 * Everything the public pages show that is not a notice or a document. Each
 * part is one content file in this folder, and one document in the admin
 * dashboard (spec section 15.4).
 */
export type Content = {
  site: Site;
  pages: Pages;
  home: Home;
  about: About;
  services: Service[];
  footer: FooterContent;
};

export type ContentKey = keyof Content;

export const contentKeys: ContentKey[] = [
  "site",
  "pages",
  "home",
  "about",
  "services",
  "footer",
];
