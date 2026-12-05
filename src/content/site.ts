import type { Site } from "./types";

// From the client's own material, as mapped in docs/CONTENT_BRIEF.md,
// section 1. The tagline and description are the client's wording.
//
// The client has not said whether it has an office, so the addresses and the
// map link are placeholders. Its social media handles differ between its
// documents, so no profile is linked until Evans has each link from the client.
export const site: Site = {
  name: "Kenya Nutrition and Dietetics Students Association",
  shortName: "KENDSA",
  tagline: "Advancing Nutrition and Dietetics in Kenya and Beyond",
  description:
    "A professional, student-led national association, established in 2023 to represent nutrition and dietetics students in Kenya.",
  phones: ["+254 733 973 038"],
  email: "kendsaofficial@gmail.com",
  physicalAddress: [
    "[[TODO: office address, one line per entry, or nothing if KENDSA has no office]]",
  ],
  postalAddress: "[[TODO: postal address, or nothing if there is none]]",
  mapUrl:
    "[[TODO: Google Maps link for the office, or nothing if there is no office]]",
  mapImage: {
    id: "/placeholders/map.svg",
    alt: "",
  },
  socials: [],
};
