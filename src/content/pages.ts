import { draft } from "./draft";
import type { Pages } from "./types";

// The header, metadata and search text of each inner page. The home page takes
// its title and description from `site`.
export const pages: Pages = {
  about: {
    title: "About Us",
    description: draft(
      "Who KENDSA is, what it works for and who leads it: the student-led association of nutrition and dietetics students in Kenya.",
    ),
  },
  services: {
    title: "Services",
    intro: draft(
      "What KENDSA does for students of nutrition and dietetics, and what they do together.",
    ),
    description: draft(
      "Membership, the annual scientific conference, mentorship, training, outreach and the other work of the Kenya Nutrition and Dietetics Students Association (KENDSA).",
    ),
  },
  news: {
    title: "News & Notices",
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
    description:
      "Phone, email and address of the Kenya Nutrition and Dietetics Students Association (KENDSA).",
  },
  search: {
    title: "Search",
    description:
      "Search the pages, notices and documents on the KENDSA website.",
  },
};
