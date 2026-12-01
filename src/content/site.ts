import { draft } from "./draft";
import type { Site } from "./types";

// The name, short name, phone, email and Instagram link come from the client's
// logo and conference posters (spec section 7.1). The rest is draft wording.
// No address has been supplied, so the address lines are stand-ins, not facts.
export const site: Site = {
  name: "Kenya Nutrition and Dietetics Students Association",
  shortName: "KENDSA",
  tagline: draft("Kenya's nutrition and dietetics students, together"),
  description: draft(
    "KENDSA is a student-led association that brings together students of nutrition and dietetics in universities and colleges across Kenya.",
  ),
  phones: ["+254 733 973 038"],
  email: "kendsaofficial@gmail.com",
  physicalAddress: [draft("Office address to be confirmed")],
  postalAddress: draft("To be confirmed"),
  mapUrl: draft("Map link to be confirmed"),
  mapImage: {
    id: "/placeholders/map.svg",
    alt: "",
  },
  socials: [
    { platform: "instagram", href: "https://www.instagram.com/kendsa/" },
  ],
};
