import type { Pages } from "./types";

// The header, metadata and search text of each inner page. The home page takes
// its title and description from `site`.
export const pages: Pages = {
  about: {
    title: "About Us",
    description:
      "[[TODO: one sentence about who the association is, for search engines]]",
  },
  services: {
    title: "Services",
    intro: "[[TODO: one line introducing the services]]",
    description:
      "[[TODO: one sentence about the services, for search engines]]",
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
