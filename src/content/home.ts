import { draft } from "./draft";
import type { ConferenceEvent, Home } from "./types";

// From docs/CONTENT_BRIEF.md, section 2. Text with no wrapper is the client's
// own wording, from its two presentations and its conference posters. Text
// marked as a draft was put together from the client's facts and is not
// approved yet.
//
// The three photos are in Cloudinary, from the client's albums. Evans chose
// them on 5 December 2026. Their descriptions say only what the photo shows.
//
// The callout announces registration for the 2027 conference and opens the
// client's own registration form, which Evans sent on 9 December 2026 (spec
// section 7.2). Its wording is a draft. Its last sentence is out of date
// after 28 December 2026, and all of it after the conference.
// The 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards,
// Kisii University, 3 and 4 March 2027 (Evans, 16 December 2026). The client
// gave no start time, so the countdown runs to the start of 3 March in Nairobi
// and stops at the end of 4 March. Change these two lines,
// and `conference` under them, for another event.
export const conferenceStart = "2027-03-03T00:00:00+03:00";
export const conferenceEnd = "2027-03-05T00:00:00+03:00";

// The same conference for search engines, which can list it as an event (spec
// section 11.2). It goes on the page of the notice named here.
export const conference: ConferenceEvent = {
  noticeSlug: "conference-theme-2027",
  name: "4th Annual KENDSA Scientific Food and Nutrition Conference & Awards",
  firstDay: "2027-03-03",
  lastDay: "2027-03-04",
  venue: "Kisii University",
  country: "KE",
};

export const home: Home = {
  hero: {
    headline: "The Pulse of Kenya’s Future Nutritionists",
    // Shortened from the client's introduction, which About Us gives in full.
    intro:
      "Launched in September 2023, we connect aspiring nutritionists and dieticians across 80+ campuses in Kenya under the mentorship of KNDI.",
    primary: { label: draft("About KENDSA"), href: "/about" },
    secondary: {
      label: draft("Call for abstracts"),
      href: "/news/call-for-abstracts-2027",
    },
    image: {
      id: "DSC01918",
      alt: draft(
        "Four young people standing together and smiling at an outdoor venue",
      ),
    },
  },
  // The tagline, split in two.
  band: {
    lineOne: "Advancing Nutrition and Dietetics",
    lineTwo: "in Kenya and Beyond",
    // Behind the tagline, so it has no description of its own.
    image: { id: "DSC02069", alt: "" },
  },
  callout: {
    heading: draft("Registration is now open"),
    text: draft(
      "Register for the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards, Kisii University, 3 and 4 March 2027. Early bird fees end on 28 December 2026.",
    ),
    link: {
      label: draft("Register for the conference"),
      href: "https://forms.gle/ifSwWM25khuYdRo49",
    },
  },
  servicesHeading: draft("What does KENDSA do?"),
  trust: {
    heading: "Why KENDSA exists",
    cards: [
      {
        title: "Unify the Tribe",
        text: "Breaking silos between Universities, KMTCs, and TVETs.",
        link: { label: draft("Why we exist"), href: "/about#why" },
      },
      {
        title: "Ignite Ambition",
        text: 'Turning "just students" into industry-ready innovators.',
        link: { label: draft("Why we exist"), href: "/about#why" },
      },
      {
        title: "Amplify the Voice",
        text: "Making sure the next generation of health leaders is heard now, not later.",
        link: { label: draft("Why we exist"), href: "/about#why" },
      },
    ],
  },
  noticesHeading: "Latest notices",
  // Set to null if the client has no featured links. The section then hides.
  featured: {
    heading: draft("More from KENDSA"),
    items: [
      {
        label: "Conference",
        title:
          "4th Annual KENDSA Scientific Food and Nutrition Conference & Awards",
        subtitle: "Kisii University, 3 and 4 March 2027",
        text: "",
        links: [
          {
            label: draft("Read the call for abstracts"),
            href: "/news/call-for-abstracts-2027",
          },
        ],
      },
      {
        label: "Webinars",
        title: "Webinars and Professional Development",
        text: draft(
          "KENDSA conducted 22 webinars in 2024, on maternal and child health, lifestyle diseases, public health, research and nutrition education.",
        ),
        links: [
          { label: draft("About our webinars"), href: "/services#webinars" },
        ],
      },
      {
        label: "Partnerships",
        title: "Partnerships Across Borders",
        text: draft(
          "KENDSA collaborates with eight student and professional bodies outside Kenya.",
        ),
        links: [
          { label: draft("See our partners"), href: "/services#partnerships" },
        ],
      },
    ],
  },
  // The heading and the caption are the client's vision. The cards are the
  // four points of its mission, "To empower, equip, and elevate nutrition
  // students through", which give a title each and no further text.
  values: {
    heading: "Our North Star",
    image: {
      id: "DSC03464",
      alt: draft("Two women smiling at a table during an event"),
    },
    caption:
      "To be the epicentre of excellence, setting the global standard for nutrition and dietetics innovation.",
    cards: [
      { title: "Cutting-edge research engagement", text: "" },
      { title: "Professional and leadership development", text: "" },
      { title: "Evidence-based advocacy", text: "" },
      { title: "Strategic national and global partnerships", text: "" },
    ],
    link: { label: draft("About KENDSA"), href: "/about" },
  },
  cta: {
    heading: "Join Us!",
    text: "Be part of KENDSA and shape the future of Nutrition & Dietetics.",
    buttonLabel: "Email us",
  },
};
