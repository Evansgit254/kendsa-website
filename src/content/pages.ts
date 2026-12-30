import { draft } from "./draft";
import type { Pages } from "./types";

// The header, metadata and search text of each inner page. The home page takes
// its title and description from `site`.
//
// The client has not been asked yet whether "What We Do" may replace
// "Services" (docs/CONTENT_BRIEF.md, section 3), so that title is a draft. The
// title is also the page's name in the menu, the quick links and the footer.
export const pages: Pages = {
  about: {
    title: "About Us",
    searchTitle: draft(
      "About the Nutrition and Dietetics Students Association",
    ),
    description: draft(
      "Who KENDSA is, why it exists and what it works towards: the student-led national association of nutrition and dietetics students in Kenya.",
    ),
  },
  services: {
    title: draft("What We Do"),
    searchTitle: draft("Nutrition Student Conferences, Webinars and Research"),
    intro: draft(
      "What KENDSA does for students of nutrition and dietetics, and what they do together.",
    ),
    description: draft(
      "KENDSA’s annual scientific conference, webinars, research, leadership development, advocacy and outreach for nutrition and dietetics students in Kenya.",
    ),
  },
  news: {
    title: "News & Notices",
    searchTitle: draft("Nutrition and Dietetics Student News and Notices"),
    intro: "The latest news and notices from KENDSA.",
    description:
      "News and notices from the Kenya Nutrition and Dietetics Students Association (KENDSA).",
  },
  downloads: {
    title: "Downloads",
    intro: "Documents and forms from KENDSA to download.",
    description:
      "Documents and forms to download from the Kenya Nutrition and Dietetics Students Association (KENDSA).",
  },
  contact: {
    title: "Contact Us",
    // The line over the contact cards. A draft, until the client approves it.
    intro: draft("We would love to hear from you."),
    description:
      "Phone number and email address of the Kenya Nutrition and Dietetics Students Association (KENDSA).",
  },
  search: {
    title: "Search",
    description:
      "Search the pages, notices and documents on the KENDSA website.",
  },
};
