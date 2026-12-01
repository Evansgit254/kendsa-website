import { draft } from "./draft";
import type { Home } from "./types";

// The callout is real: it comes from the client's call for abstracts (spec
// section 7.2). After 30 January 2027 it is out of date. Everything else is
// draft wording, and the three photos are still placeholders.
export const home: Home = {
  hero: {
    headline: draft(
      "Bringing together Kenya's nutrition and dietetics students",
    ),
    intro: draft(
      "KENDSA is a student-led association for students of nutrition and dietetics in universities and colleges across Kenya. We learn together, share our research and serve our communities.",
    ),
    primary: { label: draft("About KENDSA"), href: "/about" },
    secondary: { label: draft("What we do"), href: "/services" },
    image: { id: "/placeholders/hero.svg", alt: "" },
  },
  band: {
    lineOne: draft("Students today."),
    lineTwo: draft("Nutrition professionals tomorrow."),
    image: { id: "/placeholders/band.svg", alt: "" },
  },
  callout: {
    heading: "Call for abstracts is now open",
    text: "Share your research at the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards, Kisii University, 3 and 4 March 2027. Abstracts close on 30 January 2027.",
    link: {
      label: "Read the call for abstracts",
      href: "/news/call-for-abstracts-2027",
    },
  },
  servicesHeading: draft("What we do"),
  trust: {
    heading: draft("Why join KENDSA"),
    cards: [
      {
        title: draft("A national network"),
        text: draft(
          "Meet students of nutrition and dietetics from universities and colleges across Kenya.",
        ),
        link: { label: draft("Membership"), href: "/services#membership" },
      },
      {
        title: draft("Learning beyond the classroom"),
        text: draft(
          "Conferences, workshops and mentorship add to what you learn in class.",
        ),
        link: { label: draft("See what we do"), href: "/services" },
      },
      {
        title: draft("A voice for students"),
        text: draft(
          "We speak for students of nutrition and dietetics, and for better nutrition in Kenya.",
        ),
        link: { label: draft("About KENDSA"), href: "/about" },
      },
    ],
  },
  noticesHeading: "Latest notices",
  // Set to null if the client has no featured links. The section then hides.
  featured: {
    heading: draft("Get involved"),
    items: [
      {
        label: draft("Conference"),
        title: draft("4th Annual Scientific Conference & Awards"),
        text: draft(
          "Kisii University, 3 and 4 March 2027. Abstracts close on 30 January 2027.",
        ),
        links: [
          {
            label: draft("Conference announcement"),
            href: "/news/conference-theme-2027",
          },
          {
            label: draft("Call for abstracts"),
            href: "/news/call-for-abstracts-2027",
          },
        ],
      },
      {
        label: draft("Membership"),
        title: draft("Join KENDSA"),
        text: draft(
          "Open to students of nutrition and dietetics at certificate, diploma and degree level.",
        ),
        links: [{ label: draft("Ask about joining"), href: "/contact" }],
      },
      {
        label: draft("Documents"),
        title: draft("Forms and documents"),
        text: draft("Find the association's forms and documents in one place."),
        links: [{ label: draft("Go to Downloads"), href: "/downloads" }],
      },
    ],
  },
  values: {
    heading: draft("What we stand for"),
    image: { id: "/placeholders/values.svg", alt: "" },
    caption: draft("Learning, research and service to the community"),
    cards: [
      {
        title: draft("Professionalism"),
        text: draft(
          "We hold ourselves to the standards of the profession we are joining.",
        ),
      },
      {
        title: draft("Collaboration"),
        text: draft(
          "We work together across institutions and levels of study.",
        ),
      },
      {
        title: draft("Service"),
        text: draft(
          "We use what we learn to improve nutrition in our communities.",
        ),
      },
    ],
    link: { label: draft("More about KENDSA"), href: "/about" },
  },
  cta: {
    heading: draft("Get in touch"),
    text: draft(
      "Have a question about membership, the conference or working with KENDSA? We would be glad to hear from you.",
    ),
    buttonLabel: "Email us",
  },
};
