import type { Site } from "./types";

// From the client's own material, as mapped in docs/CONTENT_BRIEF.md,
// section 1. The tagline and description are the client's wording.
//
// KENDSA has no physical office (Evans, 5 December 2026), so there is no
// address to visit and no map. Its postal address came from George Omollo on
// 16 December 2026. Its social media handles differ between its documents, so no
// profile is linked until Evans has each link from the client.
export const site: Site = {
  name: "Kenya Nutrition and Dietetics Students Association",
  shortName: "KENDSA",
  tagline: "Advancing Nutrition and Dietetics in Kenya and Beyond",
  description:
    "A professional, student-led national association, established in 2023 to represent nutrition and dietetics students in Kenya.",
  phones: ["+254 733 973 038"],
  email: "kendsaofficial@gmail.com",
  physicalAddress: [],
  postalAddress: "P.O Box 43844-00100, Nairobi, Kenya - Kenyatta University",
  mapUrl: "",
  socials: [],
};
