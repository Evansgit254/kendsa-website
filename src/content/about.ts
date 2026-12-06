import { draft } from "./draft";
import type { About } from "./types";

// From docs/CONTENT_BRIEF.md, sections 4 and 5. Nearly all of it is the
// client's own wording, from its 2026 conference presentation, so it is not
// marked as a draft. The spellings are the client's.
//
// Left out until the client answers (brief, section 11): the names and photos
// of the office holders, the "Vision 2026 & Beyond" aims, the two awards, and
// the events whose part in KENDSA's story is not clear. The client is also to
// confirm the list of committees and that each partner is still current.
//
// The client sent no mandate, functions, goal or core values, so those parts
// are empty and the page leaves them out.
export const about: About = {
  intro:
    "The Kenya Nutrition and Dietetics Students Association isn’t just an organisation; it’s a movement. Launched in September 2023, we are the official national heartbeat of the next generation of nutrition and dietetics experts in Kenya. Born from the need to unite, inspire, and elevate, we connect aspiring nutritionists and dieticians across 80+ campuses in Kenya under the mentorship of KNDI.",
  sections: [
    {
      id: "why",
      heading: "Why It Exists",
      body: `We didn't just want a club; we wanted a catalyst to:

- **Unify the Tribe:** Breaking silos between Universities, KMTCs, and TVETs.
- **Ignite Ambition:** Turning "just students" into industry-ready innovators.
- **Amplify the Voice:** Making sure the next generation of health leaders is heard now, not later.`,
    },
  ],
  statements: {
    vision:
      "To be the epicentre of excellence, setting the global standard for nutrition and dietetics innovation.",
    // The client wrote the mission as an opening line and four points. They
    // are joined into one sentence here, with no word changed.
    mission:
      "To empower, equip, and elevate nutrition students through cutting-edge research engagement, professional and leadership development, evidence-based advocacy, and strategic national and global partnerships.",
  },
  // The history timeline, oldest first.
  events: [
    {
      date: "Sep 2023",
      title: "KENDSA launched",
      detail: "Official inauguration of KENDSA under the KNDI umbrella",
    },
    {
      date: "Jan 2024",
      title: "The Great Millet Quest",
      detail: "A nutrition advocacy event at the University of Nairobi",
    },
    {
      date: "8 Mar 2024",
      title: "1st (Inaugural) Annual KENDSA Scientific Conference",
      detail:
        "University of Nairobi, Upper Kabete Campus. Over 1,086 participants (886 in-person, 200 virtual)",
      // Uploaded by Evans on 6 Dec 2026, who said it is of this conference.
      // The file is small, 848px wide.
      photos: [
        {
          id: "IMG_3304.jpg.jpg",
          alt: draft(
            "Three people wearing name badges, standing side by side in front of a lectern",
          ),
        },
      ],
    },
    {
      date: "Mar 2024",
      title: "54th Session of the Codex Committee on Food Hygiene",
      detail: "KENDSA represented the student voice. Ole Sereni Hotel",
    },
    {
      date: "2024",
      title: "Kenya Healthcare Students Summit",
      detail: "Strathmore University",
    },
    {
      date: "2–10 Jul 2024",
      title: "Inspiring the Next Generation",
      detail: "A week-long interactive session of webinars",
    },
    {
      date: "7 Dec 2024",
      title: "1st Annual KENDSA Gala Dinner",
      detail: "Maxland Hotel, Juja",
    },
    {
      date: "7 Feb 2025",
      title: "Nutrition and Dietetics Academy (NDA) 1st Annual Awards Gala",
      detail:
        "Sponsored by KENDSA. [[TODO: the venue, once the client confirms that its album of 7 February 2025 shows this gala]]",
    },
    {
      date: "7–8 Mar 2025",
      title: "2nd Annual KENDSA Scientific Conference & General Meeting",
      detail: "Egerton University",
      // Chosen and uploaded by Evans on 6 Dec 2026, as the photos of the 3rd
      // conference below were.
      photos: [
        {
          id: "IMG_2903.jpg.jpg",
          alt: draft(
            "Seven people, most in blue T-shirts, seated and standing in front of KENDSA banners",
          ),
        },
        {
          id: "IMG_3297.jpg.jpg",
          alt: draft(
            "A row of people standing on a stage under coloured lights",
          ),
        },
        {
          id: "IMG_3299.jpg.jpg",
          alt: draft(
            "Six people with name badges standing in a row on a stage",
          ),
        },
        {
          id: "IMG_3305.jpg.jpg",
          alt: draft(
            "Five people standing together outdoors in front of a KENDSA banner",
          ),
        },
      ],
    },
    {
      date: "21 Nov 2025",
      title: "Food & Nutrition Symposium",
      detail: "Panafric Hotel, Nairobi",
    },
    {
      date: "6–7 Mar 2026",
      title:
        "3rd Annual KENDSA Scientific Food and Nutrition Conference & General Meeting",
      detail: "Kenyatta University",
      // Chosen and uploaded by Evans on 6 Dec 2026. In Cloudinary each public
      // ID ends in ".jpg", so its address needs the file type a second time.
      // The descriptions say only what the photos show.
      photos: [
        {
          id: "IMG_2745.jpg.jpg",
          alt: draft(
            "A full hall of people seated at long tables during the conference",
          ),
        },
        {
          id: "IMG_2915.jpg.jpg",
          alt: draft(
            "A group of people standing and kneeling together in front of KENDSA banners",
          ),
        },
        {
          id: "IMG_2802.jpg.jpg",
          alt: draft("People in the audience listening during a session"),
        },
        {
          id: "IMG_2793.jpg.jpg",
          alt: draft(
            "The conference hall seen from the side, with rows of people seated at long tables",
          ),
        },
      ],
    },
    {
      // Evans named this event on 6 Dec 2026 and uploaded its photos. It is
      // KNDI's conference, not KENDSA's. He gave no date, so the date is still
      // to come. The entry sits here because the photos' file names are dated
      // 11 and 14 November 2026.
      date: "[[TODO: the dates of this conference]]",
      title:
        "6th International Nutrition and Dietetics Scientific Conference (KNDI)",
      detail: "Kisii University",
      photos: [
        {
          id: "IMG-20261114-WA0311_2.jpg.jpg",
          alt: draft(
            "Six people wearing name badges, standing in a row in front of a conference banner",
          ),
        },
        {
          id: "IMG-20261111-WA0121.jpg.jpg",
          alt: draft(
            "Three people smiling through a large photo frame of the Journal of Nutrition and Dietetics",
          ),
        },
        {
          id: "IMG-20261111-WA0112_1.jpg.jpg",
          alt: draft(
            "Three people wearing yellow lanyards, close together for a selfie outside a building",
          ),
        },
        {
          id: "IMG-20261111-WA0153.jpg.jpg",
          alt: draft(
            "Three people standing in a corridor, holding a large photo frame around themselves",
          ),
        },
      ],
    },
    {
      date: "3–4 Mar 2027",
      title:
        "4th Annual KENDSA Scientific Food and Nutrition Conference & Awards",
      detail: "Kisii University. Upcoming",
    },
  ],
  // The leadership structure: each role and what it does. No office holder is
  // named until the client says whether to name them and show their photos.
  roles: [
    {
      title: "President",
      text: "Provides strategic leadership, represents KENDSA, oversees implementation of plans, and ensures all committees align with the association’s mission.",
    },
    {
      title: "Vice President",
      text: "Supports the President by coordinating committees, overseeing program progress, and strengthening internal leadership.",
    },
    {
      title: "Secretary General",
      text: "Oversees official documentation, records, and compliance to ensure smooth and accountable operations.",
    },
    {
      title: "Treasurer",
      text: "Manages financial planning, records, and reporting to ensure transparency and accountability.",
    },
    {
      title: "Organizing Secretary",
      text: "Coordinates event planning and logistics to ensure smooth and effective program implementation.",
    },
    {
      title: "Secretary – Public Relations & Media Affairs",
      text: "Leads public relations and communications to enhance visibility, engagement, and KENDSA’s public image.",
    },
  ],
  committees: [
    {
      name: "Lifestyle Diseases & HIV",
      points: [
        "Promote nutrition-focused prevention and advocacy for NCDs and HIV during health commemorations.",
        "Increase awareness of how lifestyle and diet influence disease risk.",
        "Empower students and communities with knowledge on preventive nutrition.",
        "Enhance student participation in health advocacy activities.",
      ],
    },
    {
      name: "Nutrition Education",
      points: [
        "Strengthen nutrition literacy and address emerging nutrition challenges for professional and community advocacy.",
        "Hosted nutrition webinars reaching over 100 participants locally and internationally.",
        "Promoted informed dialogue on national nutrition issues.",
      ],
    },
    {
      name: "Maternal, Infant & Child Nutrition",
      points: [
        "Promote optimal nutrition across the lifecycle, especially during pregnancy and early childhood.",
        "Strengthened awareness of the importance of the first 1,000 days of life.",
        "Promoted interdisciplinary dialogue and visibility of student-led maternal and child health advocacy.",
      ],
    },
  ],
  partners: [
    {
      name: "Makerere University (MUHUNSA)",
      text: "Research partnerships & public health campaigns",
    },
    {
      name: "Chalimbana University (CHAUFOSNA)",
      text: "Student exchange programs & joint publications",
    },
    {
      name: "University of Ibadan (ANSS)",
      text: "Policy dialogue & cultural exchange initiatives",
    },
    {
      name: "Levy Mwanawasa Medical University, Zambia",
      text: "Technical webinars & leadership exchange programs",
    },
    {
      name: "University of Karachi, Department of Human Nutrition, Pakistan",
      text: "Academic collaboration & cross-continental knowledge sharing",
    },
    {
      name: "Hawassa University (HU-NAFSSA)",
      text: "Nutrition research engagement & student scientific exchange",
    },
    {
      name: "European Network of Dietetic Students (ENDietS)",
      text: "Global mentorship, professional networking & international exposure",
    },
    {
      name: "Institute of Food Technologists Student Association (IFTSA)",
      text: "Africa Community Session",
    },
  ],
};
