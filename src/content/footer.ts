import { draft } from "./draft";
import type { FooterContent } from "./types";

// Draft wording. The footer's first list of links, "Quick links", is worked
// out from the pages in navigation.ts.
export const footer: FooterContent = {
  cta: { label: draft("Become a member"), href: "/services#membership" },
  featuredLinks: [
    { label: draft("Conference 2027"), href: "/news/conference-theme-2027" },
    {
      label: draft("Call for abstracts"),
      href: "/news/call-for-abstracts-2027",
    },
    { label: draft("Mentorship"), href: "/services#mentorship" },
  ],
  second: {
    heading: draft("For students"),
    links: [
      { label: draft("Membership"), href: "/services#membership" },
      {
        label: draft("Annual Scientific Conference"),
        href: "/services#annual-conference",
      },
      { label: draft("Training and Workshops"), href: "/services#training" },
    ],
  },
};
