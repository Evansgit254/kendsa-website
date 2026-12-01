import type { About } from "./types";

// Nothing here has come from the client yet. A section with no content is not
// rendered, so delete any block the client does not want instead of leaving it
// as a placeholder.
export const about: About = {
  intro: "[[TODO: who the association is, one or two paragraphs]]",
  sections: [
    {
      id: "history",
      heading: "History",
      body: "[[TODO: the association's history]]",
    },
    {
      id: "mandate",
      heading: "Mandate",
      body: "[[TODO: the association's mandate, or delete this section]]",
    },
  ],
  functions: [
    "[[TODO: function 1, or delete this list]]",
    "[[TODO: function 2]]",
    "[[TODO: function 3]]",
  ],
  statements: {
    vision: "[[TODO: vision statement]]",
    mission: "[[TODO: mission statement]]",
    goal: "[[TODO: goal statement, or delete it]]",
  },
  values: [
    {
      label: "[[TODO: core value 1]]",
      text: "[[TODO: core value 1, one line]]",
    },
    {
      label: "[[TODO: core value 2]]",
      text: "[[TODO: core value 2, one line]]",
    },
    {
      label: "[[TODO: core value 3]]",
      text: "[[TODO: core value 3, one line]]",
    },
  ],
  leadership: [
    {
      name: "[[TODO: leader 1 name, or delete this list]]",
      title: "[[TODO: leader 1 title]]",
      image: { id: "/placeholders/person.svg", alt: "" },
    },
    {
      name: "[[TODO: leader 2 name]]",
      title: "[[TODO: leader 2 title]]",
      image: { id: "/placeholders/person.svg", alt: "" },
    },
  ],
};
