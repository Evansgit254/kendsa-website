import type { Site } from "./types";

// Known so far, from the client's logo and conference posters (spec section 7.1).
// Everything else waits for the client.
export const site: Site = {
  name: "Kenya Nutrition and Dietetics Students Association",
  shortName: "KENDSA",
  tagline: "[[TODO: tagline, one short line]]",
  description:
    "[[TODO: one sentence describing the association, for search engines and the footer]]",
  phones: ["+254 733 973 038"],
  email: "kendsaofficial@gmail.com",
  physicalAddress: ["[[TODO: physical address, one entry per line]]"],
  postalAddress: "[[TODO: postal address]]",
  mapUrl: "[[TODO: Google Maps link for the office]]",
  mapImage: {
    id: "/placeholders/map.svg",
    alt: "",
  },
  socials: [
    { platform: "instagram", href: "https://www.instagram.com/kendsa/" },
  ],
};
