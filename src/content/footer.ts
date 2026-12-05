import { draft } from "./draft";
import type { FooterContent } from "./types";

// Draft wording: the client has sent nothing for the footer. Every link goes
// to a page or an entry that exists. The footer's first list of links, "Quick
// links", is worked out from the pages in navigation.ts.
export const footer: FooterContent = {
  cta: { label: draft("Contact KENDSA"), href: "/contact" },
  featuredLinks: [
    { label: draft("Conference 2027"), href: "/news/conference-theme-2027" },
    {
      label: draft("Call for abstracts"),
      href: "/news/call-for-abstracts-2027",
    },
    { label: draft("Partnerships"), href: "/services#partnerships" },
  ],
  second: {
    heading: draft("For students"),
    links: [
      {
        label: draft("Annual Scientific Conference"),
        href: "/services#annual-conference",
      },
      { label: draft("Webinars"), href: "/services#webinars" },
      { label: draft("Research Engagement"), href: "/services#research" },
    ],
  },
};
