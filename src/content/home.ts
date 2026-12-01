import type { Home } from "./types";

// Only the callout is real so far: it comes from the client's call for
// abstracts (spec section 7.2). After 30 January 2027 it is out of date.
export const home: Home = {
  hero: {
    headline: "[[TODO: hero headline, up to 10 words]]",
    intro: "[[TODO: hero introduction, up to 40 words]]",
    primary: {
      label: "[[TODO: first hero button label and where it goes]]",
      href: "/about",
    },
    secondary: {
      label: "[[TODO: second hero button label and where it goes]]",
      href: "/services",
    },
    image: { id: "/placeholders/hero.svg", alt: "" },
  },
  band: {
    lineOne: "[[TODO: image band tagline, first line]]",
    lineTwo: "[[TODO: image band tagline, second line]]",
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
  servicesHeading: "[[TODO: heading above the services grid]]",
  trust: {
    heading: "[[TODO: heading above the three trust cards]]",
    cards: [
      {
        title: "[[TODO: trust card 1 title]]",
        text: "[[TODO: trust card 1 text, one or two sentences]]",
        link: {
          label: "[[TODO: trust card 1 button label and where it goes]]",
          href: "/",
        },
      },
      {
        title: "[[TODO: trust card 2 title]]",
        text: "[[TODO: trust card 2 text, one or two sentences]]",
        link: {
          label: "[[TODO: trust card 2 button label and where it goes]]",
          href: "/",
        },
      },
      {
        title: "[[TODO: trust card 3 title]]",
        text: "[[TODO: trust card 3 text, one or two sentences]]",
        link: {
          label: "[[TODO: trust card 3 button label and where it goes]]",
          href: "/",
        },
      },
    ],
  },
  noticesHeading: "Latest notices",
  // Set to null if the client has no featured links. The section then hides.
  featured: {
    heading: "[[TODO: heading above the featured links]]",
    items: [
      {
        label: "[[TODO: featured link 1 small label]]",
        title: "[[TODO: featured link 1 title]]",
        text: "[[TODO: featured link 1 description]]",
        links: [
          {
            label: "[[TODO: featured link 1 link label and address]]",
            href: "/",
          },
        ],
      },
      {
        label: "[[TODO: featured link 2 small label]]",
        title: "[[TODO: featured link 2 title]]",
        text: "[[TODO: featured link 2 description]]",
        links: [
          {
            label: "[[TODO: featured link 2 link label and address]]",
            href: "/",
          },
        ],
      },
      {
        label: "[[TODO: featured link 3 small label]]",
        title: "[[TODO: featured link 3 title]]",
        text: "[[TODO: featured link 3 description]]",
        links: [
          {
            label: "[[TODO: featured link 3 link label and address]]",
            href: "/",
          },
        ],
      },
    ],
  },
  values: {
    heading: "[[TODO: heading of the values section]]",
    image: { id: "/placeholders/values.svg", alt: "" },
    caption: "[[TODO: caption on the values photo]]",
    cards: [
      {
        title: "[[TODO: value 1 heading]]",
        text: "[[TODO: value 1, one line]]",
      },
      {
        title: "[[TODO: value 2 heading]]",
        text: "[[TODO: value 2, one line]]",
      },
      {
        title: "[[TODO: value 3 heading]]",
        text: "[[TODO: value 3, one line]]",
      },
    ],
    link: { label: "[[TODO: values button label]]", href: "/about" },
  },
  cta: {
    heading: "[[TODO: heading of the contact call to action]]",
    text: "[[TODO: one or two sentences inviting people to get in touch]]",
    buttonLabel: "Email us",
  },
};
