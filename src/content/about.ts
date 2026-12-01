import { draft } from "./draft";
import type { About } from "./types";

// Draft wording. Nothing here has come from the client yet. A section with no
// content is not rendered, so delete any block the client does not want.
//
// What is left out on purpose, because only the client can supply it: when and
// how the association was founded, how many members and chapters it has, its
// registration, and the names of its leaders. The "Mandate" section was
// removed for the same reason. Add it back to `sections` if the client wants it.
export const about: About = {
  intro: draft(
    `The Kenya Nutrition and Dietetics Students Association (KENDSA) is a national association run by students, for students. It brings together students of nutrition and dietetics from universities and colleges across Kenya, at certificate, diploma and degree level.

KENDSA gives students a place to learn from one another, to share their research and to prepare for work in the profession. It is non-political and non-religious.`,
  ),
  sections: [
    {
      id: "history",
      heading: "History",
      // The hosts and dates of the earlier conferences come from the host
      // universities' own pages, not from the client. Check them with KENDSA.
      body: draft(
        "KENDSA holds a scientific conference every year. Egerton University hosted the second in March 2025, and Kenyatta University hosted the third in March 2026. Kisii University hosts the fourth on 3 and 4 March 2027.",
      ),
    },
  ],
  functions: [
    draft(
      "Bring together students of nutrition and dietetics from universities and colleges across Kenya",
    ),
    draft(
      "Hold a scientific conference each year, where students present their research",
    ),
    draft("Link students with mentors who work in the profession"),
    draft("Run training, competitions and awards that recognise good work"),
    draft("Promote good nutrition in communities through outreach"),
    draft("Speak for students of nutrition and dietetics"),
  ],
  statements: {
    vision: draft(
      "A Kenya where every student of nutrition and dietetics is ready to lead in improving the nation's health.",
    ),
    mission: draft(
      "To bring together students of nutrition and dietetics, and to build their knowledge, skills and professional character through learning, research, mentorship and service.",
    ),
    goal: draft(
      "To give every member the chance to learn, to share their work and to serve their community before they graduate.",
    ),
  },
  values: [
    {
      label: draft("Professionalism"),
      text: draft(
        "We hold ourselves to the standards of the profession we are joining.",
      ),
    },
    {
      label: draft("Integrity"),
      text: draft(
        "We are honest in our studies, our research and our dealings with others.",
      ),
    },
    {
      label: draft("Collaboration"),
      text: draft("We work together across institutions and levels of study."),
    },
    {
      label: draft("Service"),
      text: draft(
        "We use what we learn to improve nutrition in our communities.",
      ),
    },
  ],
  // The names are stand-ins. No person is named until the client supplies the
  // names, titles and photos, and each person agrees to be shown.
  leadership: [
    {
      name: draft("Name to be confirmed"),
      title: draft("President"),
      image: { id: "/placeholders/person.svg", alt: "" },
    },
    {
      name: draft("Name to be confirmed"),
      title: draft("Organising Secretary"),
      image: { id: "/placeholders/person.svg", alt: "" },
    },
  ],
};
