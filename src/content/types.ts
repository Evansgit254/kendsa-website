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
  /** Google Maps link. Empty when there is no office to find. */
  mapUrl: string;
  /** The still picture of the map. Left out when there is no map. */
  mapImage?: Img;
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
  /** The H1, the breadcrumb label and the page's name in the menu. */
  title: string;
  /**
   * The page's name in search results, share previews and the browser tab,
   * where "About Us" alone says too little. Without it, `title` is used.
   */
  searchTitle?: string;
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

/** A conference, as search engines are told about it. Days as 2027-03-03. */
export type ConferenceEvent = {
  /** The notice whose page is about the conference. */
  noticeSlug: string;
  name: string;
  firstDay: string;
  lastDay: string;
  venue: string;
  /** Two letters, such as KE. */
  country: string;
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
    /** Up to 4. The text may be empty. */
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
  /**
   * A poster or photo for this entry. The home page shows it whole on its
   * large first card, so it is seen only while this entry is the first.
   */
  image?: Img;
  /**
   * Pictures shown under the entry on What We Do, such as certificates.
   * Each opens full size in a new tab.
   */
  photos?: Img[];
};

/** One entry in the history timeline on About Us. */
export type AboutEvent = {
  /** As it reads on the page: "8 Mar 2024", "Mar 2024" or "2024". */
  date: string;
  title: string;
  /** The place, and a line about the event. */
  detail?: string;
  /**
   * Up to 16 photos of the event. The first four are laid out together, the
   * first largest. Any more are under a button, "More photos".
   */
  photos?: Img[];
  /** A document about the event, such as a letter, shown under the photos. */
  document?: EventDocument;
};

/** A document on a timeline entry, shown as a picture of each page. */
export type EventDocument = {
  /** What the document is, shown above its pages. */
  title: string;
  /** A picture of each page, in order, up to 12. Each opens full size. */
  pages: Img[];
};

/** A partner on About Us. */
export type AboutPartner = {
  name: string;
  /**
   * What the partnership covers, in one line, or empty. A partner with this
   * line is also listed on What We Do, under Partnerships Across Borders.
   */
  text: string;
  /** The partner's logo, shown on a white panel above the name. */
  logo?: Img;
};

/** The person who holds an office. Named only with their agreement. */
export type AboutHolder = {
  name: string;
  /** A short line under the name, such as the person's other positions. */
  note?: string;
  /** A portrait. It is cut to a square. */
  image?: Img;
  /** Markdown. The page opens it in place, under "Read biography". */
  bio?: string;
};

/** One of the officials of a year, as the client listed them. */
export type AboutOfficial = {
  name: string;
  position: string;
  institution: string;
};

/** The main office holders of one year. */
export type AboutLeadershipYear = {
  /** As it reads on the page, such as "2024/2025". */
  year: string;
  officers: AboutOfficial[];
};

/** A role in the leadership structure, and what it does. */
export type AboutRole = {
  title: string;
  text: string;
  /** Left out until the person agrees to be named. */
  holder?: AboutHolder;
};

export type About = {
  /** Markdown. */
  intro: string;
  /** Parts written as text, such as "why" or a mandate. Each body is Markdown. */
  sections: { id: string; heading: string; body: string }[];
  functions?: string[];
  statements: { vision?: string; mission?: string; goal?: string };
  values?: { label: string; text: string }[];
  /** The history timeline, oldest first. */
  events?: AboutEvent[];
  roles?: AboutRole[];
  committees?: {
    name: string;
    points: string[];
    /** The committee's National Officer, shown under its points. */
    officer?: AboutHolder;
  }[];
  partners?: AboutPartner[];
  /** Sponsors, in a part of their own after the partners. */
  sponsors?: AboutPartner[];
  /** The officials of 2024/2025, in a part of their own at the end. */
  officials?: AboutOfficial[];
  /** The main office holders of each year, last on the page. */
  leadershipHistory?: AboutLeadershipYear[];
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
