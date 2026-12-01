import { draft } from "./draft";
import type { Service } from "./types";

// Draft wording. The client has not supplied its services yet, so these eight
// are drawn from its conference posters and from what public pages say the
// association does. Replace the whole list with the client's own services, in
// the order it wants them.
export const services: Service[] = [
  {
    slug: "membership",
    title: draft("Membership"),
    summary: draft(
      "Join students of nutrition and dietetics from across Kenya.",
    ),
    description: draft(
      `KENDSA is run by students, for students. It brings together students of nutrition and dietetics from universities and colleges across Kenya, at certificate, diploma and degree level.

Members take part in the association's events and programmes, and meet students from other institutions.`,
    ),
    link: { label: draft("Ask about joining"), href: "/contact" },
  },
  {
    slug: "annual-conference",
    title: draft("Annual Scientific Conference"),
    summary: draft(
      "Students present their research and learn from people in the profession.",
    ),
    description: draft(
      `Each year KENDSA holds a scientific food and nutrition conference. Students present their research, hear from speakers in the field and meet students from other institutions.

The 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards is at Kisii University on 3 and 4 March 2027.`,
    ),
    link: {
      label: draft("Read the conference announcement"),
      href: "/news/conference-theme-2027",
    },
  },
  {
    slug: "mentorship",
    title: draft("Mentorship"),
    summary: draft("Guidance from people who already work in the profession."),
    description: draft(
      "KENDSA links students with mentors who work in nutrition and dietetics. A mentor can help a student to understand the profession, to plan their studies and to prepare for work after graduation.",
    ),
  },
  {
    slug: "research",
    title: draft("Research and Abstracts"),
    summary: draft(
      "Encouragement to carry out research, and a place to share it.",
    ),
    description: draft(
      "KENDSA encourages students to carry out research and to share what they find. The annual conference invites abstracts from students, who present their work to an audience of students and professionals.",
    ),
    link: {
      label: draft("Read the call for abstracts"),
      href: "/news/call-for-abstracts-2027",
    },
  },
  {
    slug: "training",
    title: draft("Training and Workshops"),
    summary: draft("Practical sessions that add to what is taught in class."),
    description: draft(
      "Workshops and talks give students skills that add to their coursework, on subjects such as research methods, new technology in nutrition and getting ready for work.",
    ),
  },
  {
    slug: "community-outreach",
    title: draft("Community Outreach"),
    summary: draft("Taking what students learn to the communities they serve."),
    description: draft(
      "Students use what they learn to serve the public. Through outreach, KENDSA members share reliable information on food and nutrition with communities.",
    ),
  },
  {
    slug: "competitions-and-awards",
    title: draft("Competitions and Awards"),
    summary: draft("Recognition for students who do outstanding work."),
    description: draft(
      "KENDSA recognises students who stand out. Awards are presented at the annual conference, and students take part in nutrition competitions with their peers.",
    ),
  },
  {
    slug: "advocacy",
    title: draft("Advocacy and Representation"),
    summary: draft("A common voice for students of nutrition and dietetics."),
    description: draft(
      "KENDSA speaks for students of nutrition and dietetics on matters that affect their training and their future in the profession. It also adds its voice to calls for better nutrition in Kenya.",
    ),
  },
];
