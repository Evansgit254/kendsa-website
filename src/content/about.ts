import { draft } from "./draft";
import type { About } from "./types";

// From docs/CONTENT_BRIEF.md, sections 4 and 5. Nearly all of it is the
// client's own wording, from its 2026 conference presentation, so it is not
// marked as a draft. The spellings are the client's.
//
// Left out until the client answers (brief, section 11): the office holders
// who have sent no profile yet, the "Vision 2026 & Beyond" aims, the two
// awards, and the events whose part in KENDSA's story is not clear. The
// client is also to confirm the list of committees and that each partner is
// still current.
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
    // How the association began, added on 9 Dec 2026 from the document
    // "History of KENDSA", which Evans sent on 6 Dec 2026 and again on 9 Dec
    // 2026. The heading and the wording are drafts for the client to approve.
    // Every fact is the document's, and each one about a person is also in
    // the President's own profile further down. The figures are the
    // timeline's and the registration number is the certificate's.
    //
    // Left out because they differ from the client's other material: the
    // headquarters, the number of institutions, the conference themes and
    // the document's second motto. Left out too: its passages on one office
    // holder, the other people it names in passing, one of whom has sent no
    // profile, and who spoke at the first conference, which no other source
    // gives. The content brief, section 5, has the detail and what the client
    // is to confirm.
    {
      id: "story",
      heading: draft("How It Began"),
      body: draft(`KENDSA began with an idea. In his second year at Kenyatta University, George Omollo saw significant gaps for students of nutrition and dietetics: little representation at national level, too little structured mentorship from practising professionals, and few ways to network across institutions. He shared the vision with his classmates, reached out to the leaders of nutrition student associations at other universities, and brought together the group that formed the first leadership team. The association was founded in 2023.

Early support came from Dr. David Okeyo, CEO of the Kenya Nutritionists and Dieticians Institute (KNDI), who issued a circular encouraging accredited institutions to form local chapters. Prof. Ruth K. Oniang’o and other professionals gave their mentorship.

The formal public launch followed on 8 March 2024, at the Inaugural Scientific Conference at the University of Nairobi’s Upper Kabete Campus. More than a thousand people took part: 886 in person and 200 online.

Since then KENDSA has grown through its annual scientific conferences, webinars, membership drives, local chapter activities and partnerships, both local and international. It is registered with the Registrar of Societies, under registration number SOCA-AKTYOWB, and its emphasis remains on bridging classroom learning and professional practice.`),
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
      // On 13 Dec 2026 the client pointed to this entry and sent KNDI's
      // circular of 26 January 2024, which introduces KENDSA to universities
      // and colleges and has KNDI's protocol for overseeing KENDSA attached.
      // Evans asked for it to be added. Each page is a picture made in
      // Cloudinary from the PDF, as the certificates on What We Do are. The
      // title and descriptions are Claude's, from the document itself.
      document: {
        title: draft(
          "KNDI’s circular of 26 Jan 2024 introducing KENDSA to universities and colleges",
        ),
        pages: [
          {
            id: "kndi-circular-2024-01-26-page-1",
            alt: draft(
              "Page 1 of KNDI’s circular of 26 Jan 2024 to universities and colleges, on associations for students of nutrition and dietetics",
            ),
          },
          {
            id: "kndi-circular-2024-01-26-page-2",
            alt: draft(
              "Page 2 of the circular, in which KNDI introduces KENDSA and names its officials, signed by KNDI’s chief executive",
            ),
          },
          {
            id: "kndi-circular-2024-01-26-page-3",
            alt: draft(
              "Page 1 of KNDI’s protocol for overseeing KENDSA, attached to the circular",
            ),
          },
          {
            id: "kndi-circular-2024-01-26-page-4",
            alt: draft("Page 2 of KNDI’s protocol for overseeing KENDSA"),
          },
        ],
      },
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
      // On 13 Dec 2026 Evans passed on the client's word, from George
      // Omollo, that these four photos are of this conference. They were
      // first placed under the 2nd conference. Evans chose and uploaded
      // them on 6 Dec 2026. His other photo of this conference,
      // "IMG_3304.jpg.jpg", is from the same set and is left out, because
      // an entry shows four at most and it is the smallest file.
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
        // Evans uploaded this on 14 Dec 2026, after George Omollo said it
        // is also of the 1st conference. A fifth photo, so it is under
        // "More photos".
        {
          id: "0d524a99-dd62-4154-8bc1-2329d80d65ea",
          alt: draft(
            "A lecture hall full of students seated at rows of wooden desks, with a KENDSA logo in the corner",
          ),
        },
      ],
    },
    {
      date: "Mar 2024",
      title: "54th Session of the Codex Committee on Food Hygiene",
      detail: "KENDSA represented the student voice. Ole Sereni Hotel",
      // Uploaded by Evans on 9 Dec 2026 as a photo of this session. It is a
      // screenshot 719px wide, so a larger copy would look sharper. The
      // session's own backdrop is in the picture, as part of the scene.
      photos: [
        {
          id: "IMG-20261209-WA0006",
          alt: draft(
            "A large group standing behind a long table, in front of the backdrop of the 54th Session of the Codex Committee on Food Hygiene",
          ),
        },
      ],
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
    // The next entry is from the certificate of registration, an official
    // document Evans supplied on 6 Dec 2026. Its date and the registration
    // number are the document's. The wording is a draft. On 9 Dec 2026 Evans
    // said that only certificate numbers go on the site from such documents,
    // so the entry for KNDI's letter to the Registrar of Societies, which
    // has none, was taken out.
    {
      date: "7 Nov 2024",
      title: draft("Registered under the Societies Act"),
      detail: draft(
        "Certificate of registration from the Registrar of Societies. Registration number SOCA-AKTYOWB",
      ),
    },
    {
      date: "7 Dec 2024",
      title: "1st Annual KENDSA Gala Dinner",
      detail: "Maxland Hotel, Juja",
      // Uploaded by Evans on 9 Dec 2026 as "2024 gala dinner pictures", with
      // more perhaps to come. His second upload, "IMG-20261209-WA0005", is on
      // its side, so the photo here is an upright copy that Claude made in
      // Cloudinary from it. His upload is unchanged. The descriptions say
      // only what the photos show.
      photos: [
        {
          id: "IMG-20261209-WA0004",
          alt: draft(
            "Three people in evening wear standing in front of a KENDSA banner",
          ),
        },
        {
          id: "IMG-20261209-WA0005-upright",
          alt: draft(
            "Guests standing beside dinner tables laid in white and orange, some of them clapping",
          ),
        },
      ],
    },
    {
      date: "7 Feb 2025",
      title: "Nutrition and Dietetics Academy (NDA) 1st Annual Awards Gala",
      // The venue is from the client's album message dated 7 February 2025,
      // which calls the evening "Food and Nutrition Awards". On 13 Dec 2026
      // the client sent the gala's poster and seven photos for this entry,
      // saying to begin from the poster, which settles that the album shows
      // this gala. Evans had uploaded them that day as more photos of the
      // Food & Nutrition Symposium. The poster comes first, as the client
      // asked. The order of the rest is Claude's: the three that show the
      // evening best are laid out, and the others are under "More photos".
      // Claude saw the poster and six of them in the client's screenshots,
      // and its descriptions come from that. It has not seen the last, so its
      // description says only what Cloudinary finds in it.
      detail: "Sponsored by KENDSA. CHAK hotel, Nairobi",
      photos: [
        {
          id: "97d83fb4-31ec-453d-9a2f-1cd01bf0742b",
          alt: draft(
            "The poster for the Food, Nutrition and Dietetics Awards Gala Dinner, its first annual edition, on 7 February 2025 from 6pm, with a trophy and its sponsors’ logos",
          ),
        },
        {
          id: "b5778ef7-8eb0-4639-9158-41838a25a0ca",
          alt: draft(
            "A woman and a man in a dinner jacket holding a certificate, in front of a KENDSA banner",
          ),
        },
        {
          id: "525cf4fc-75f0-4817-ac39-2c342197477a",
          alt: draft(
            "A woman receiving a certificate from two men in suits, in front of a KNDI Journal of Nutrition and Dietetics banner",
          ),
        },
        {
          id: "9d129dc1-bc72-4582-bee0-e5a1e68251bf",
          alt: draft(
            "Guests in evening wear seated around a dinner table laid in orange and blue",
          ),
        },
        {
          id: "10a7376d-2448-4aad-8adc-09995edc5e6a",
          alt: draft(
            "Two men in dinner jackets and bow ties holding a certificate, in front of a banner with a laurel wreath",
          ),
        },
        {
          id: "ea1435ca-0e35-40a1-85e8-524197091621",
          alt: draft(
            "A group standing in a row in front of a projector screen",
          ),
        },
        {
          id: "1bc6c634-feb0-4f00-97b8-9d1f8fe3da3a",
          alt: draft("A guest reading a brochure at a dinner table"),
        },
        {
          id: "09ffb474-cb3b-4f27-aff1-d50f0e2311e9",
          alt: draft("A close-up of one guest at the gala"),
        },
      ],
    },
    {
      date: "7–8 Mar 2025",
      title: "2nd Annual KENDSA Scientific Conference & General Meeting",
      detail: "Egerton University",
      // Its first photos moved to the 1st conference on 13 Dec 2026, on the
      // client's word. Two that Evans uploaded next, IMG_0395 and IMG_0396,
      // the client called the wrong photos the same evening, so they are off.
      // These four Evans uploaded instead, from the files George Omollo sent:
      // their camera data dates them 7 and 8 March 2025, the conference's
      // own days. Claude has not seen them, so their descriptions give the
      // day from that data and only what Cloudinary finds in them.
      photos: [
        {
          id: "IMG_0393",
          alt: draft(
            "A crowd at the conference on its second day, 8 March 2025",
          ),
        },
        {
          id: "IMG_0394",
          alt: draft(
            "A large group of people standing together at the conference on 8 March 2025",
          ),
        },
        {
          id: "IMG_0397",
          alt: draft("People at the conference on its first day, 7 March 2025"),
        },
        {
          id: "IMG_0398",
          alt: draft("The conference on its first day, 7 March 2025"),
        },
      ],
    },
    {
      date: "21 Nov 2025",
      title: "Food & Nutrition Symposium",
      detail: "Panafric Hotel, Nairobi",
      // These are the photos George Omollo sent Evans for this symposium, in
      // his order. Evans uploaded them on 13 Dec 2026. Claude saw them in
      // Evans's screenshot of the message and matched each by the faces and
      // colours Cloudinary finds in it. The eight Evans uploaded next as more
      // photos of it are of the NDA's gala of 7 February 2025, as the client
      // said on 13 Dec 2026, and are on that entry.
      photos: [
        {
          id: "36e59a36-3ab7-4ab4-8e31-c3f5ba314276",
          alt: draft(
            "Four people standing side by side outdoors, in front of plants and a wooden lattice",
          ),
        },
        {
          id: "72a49a3a-5df0-447c-8735-e808ff793fd1",
          alt: draft(
            "Two men standing together outdoors, one in a black polo shirt and one in a grey checked suit",
          ),
        },
        {
          id: "334944a1-f3b6-4a08-9624-9e9502e27b9a",
          alt: draft(
            "A group of people in formal wear standing in a row in front of a wood-panelled wall hung with pictures",
          ),
        },
      ],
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
        // Seven more, sent by George Omollo ("on 3rd conference at Kenyatta
        // University add the following photos too") and uploaded by Evans on
        // 14 Dec 2026. Alt text is generic until George describes them.
        {
          id: "380ade42-dbac-4273-8829-9c8c4a114d74",
          alt: draft(
            "Photo 5 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
        {
          id: "3048bdb9-1df8-45b6-97f5-fbd2887b044c",
          alt: draft(
            "Photo 6 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
        {
          id: "b83de25d-60e7-4400-9eb8-e2de55fa7a03",
          alt: draft(
            "Photo 7 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
        {
          id: "b0216216-2ed9-43e2-93bd-f50c122ee347",
          alt: draft(
            "Photo 8 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
        {
          id: "687fea78-f125-4233-8fb2-39e56c9c1d60",
          alt: draft(
            "Photo 9 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
        {
          id: "0374a701-ffb0-446a-88e0-ee7b891346ea",
          alt: draft(
            "Photo 10 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
        {
          id: "3c4adde6-25e7-4660-a518-c4ed76239cbc",
          alt: draft(
            "Photo 11 of the 3rd Annual KENDSA Scientific Food and Nutrition Conference at Kenyatta University",
          ),
        },
      ],
    },
    {
      date: "24 Apr 2026",
      title: "Nutrition Academy Food and Nutrition Awards",
      // Added on 13 Dec 2026 from George Omollo's message, which Evans passed
      // on. The name and the date are his. He gave no venue. He pointed to a
      // place before the 3rd conference, but Evans confirmed the date on 14
      // Dec 2026, so the entry is after the conference, in date order.
      //
      // The photos are the three Evans uploaded for the awards on 13 Dec
      // 2026, in the order the client sent them: the man in the bow tie, the
      // trophy, then the group. Claude saw the first in Evans's screenshot of
      // the message, and the other two in the client's messages that Evans
      // showed on 14 Dec 2026, and matched each by its shape and the faces
      // Cloudinary finds in it.
      photos: [
        {
          id: "7a28e5d7-1e9e-42f0-aa67-62e76cde5752",
          alt: draft(
            "A man in a black suit and bow tie holding a glass award, with guests seated at tables behind him",
          ),
        },
        {
          id: "a887b57e-f338-454b-ada4-eed114e1128a",
          alt: draft(
            "A glass trophy from the Food and Nutrition Awards 2026: the Nutrition Media Excellence Award, engraved with George Omollo’s name",
          ),
        },
        {
          id: "b06d6e4d-8b3c-402c-8fe5-aec76b07e2ed",
          alt: draft(
            "Six people in formal wear holding certificates and gold trophies",
          ),
        },
      ],
    },
    {
      // Evans named this event on 6 Dec 2026 and uploaded its photos. It is
      // KNDI's conference, not KENDSA's. He gave no date. The year is from
      // the President's profile, which says the conference was in 2026. The
      // entry sits here because the photos' file names are dated 11 and 14
      // November 2026.
      date: "2026",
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
        // George Omollo asked on 14 Dec 2026 for these ten photos to be added
        // to this conference. Evans uploaded them to Cloudinary the same day.
        // They are in the order the upload listed them, and nobody has
        // described them yet, so each has a plain draft description.
        {
          id: "109fd407-2319-49d4-b1c2-32a97373ae25",
          alt: draft(
            "Photo 5 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "2a00b6ab-3e8c-4325-97e2-803b06552a12",
          alt: draft(
            "Photo 6 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "82aded53-61b1-47b0-ae38-4c7f2755d964",
          alt: draft(
            "Photo 7 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "a044462d-5257-4405-983e-8fa6a0accced",
          alt: draft(
            "Photo 8 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "3086d2df-5343-4abb-bcbf-0b2c320dba3f",
          alt: draft(
            "Photo 9 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "1995c030-a8aa-44e7-aed6-ab3705507910",
          alt: draft(
            "Photo 10 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "b89124e7-ce6d-4871-bfb4-301a6956d0c2",
          alt: draft(
            "Photo 11 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "f7b6bea1-585b-4270-b241-f72da4f1796c",
          alt: draft(
            "Photo 12 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "c09c942b-b6e8-4615-b79b-b55098d7f93d",
          alt: draft(
            "Photo 13 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
          ),
        },
        {
          id: "e237655d-a07c-4868-9602-07dc6dd69eef",
          alt: draft(
            "Photo 14 of the 6th International Nutrition and Dietetics Scientific Conference at Kisii University",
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
  // The leadership structure: each role and what it does. An office holder is
  // named only once their own biography has come from the client through
  // Evans, which is taken as their agreement. Three did on 6 Dec 2026, and
  // three more on 9 Dec 2026. Each biography is the person's own wording.
  // Headings that were all in capitals are in sentence case.
  //
  // The first six roles are the client's leadership structure, in its order
  // and its words. The seventh is not in it: see the note there.
  roles: [
    {
      title: "President",
      text: "Provides strategic leadership, represents KENDSA, oversees implementation of plans, and ensures all committees align with the association’s mission.",
      // From the document "George_Omollo_KENDSA_Leadership_Profile", which
      // says it was "prepared for the Leadership Board section of the KENDSA
      // website". Evans uploaded the portrait on 6 Dec 2026.
      holder: {
        name: "George Omollo (Otieno Omollo)",
        note: "Founder & President",
        image: {
          id: "GEORGE_OMOLLO_Passport_24_1.jpg.jpg",
          alt: draft("Portrait of George Omollo"),
        },
        bio: `#### Role

George Omollo serves as the Founder and President of the Kenya Nutrition and Dietetics Students Association (KENDSA). He provides strategic leadership, drives the association’s national agenda, oversees major programmes and partnerships, and represents KENDSA in engagements with the regulator (KNDI), academic institutions, professional bodies, and international collaborators.

#### Background & Journey

While studying at Kenyatta University, George observed significant gaps in the nutrition and dietetics student community: limited national representation of student interests, insufficient structured mentorship from practising professionals, and weak cross-institutional networking opportunities. In his second year, he conceived the idea of a unified national student association.

He shared the vision with classmates, reached out to student association leaders in other institutions, and assembled an early leadership team. He personally led the registration process with the Registrar of Societies and secured critical support from Dr. David Okeyo, CEO of the Kenya Nutritionists and Dieticians Institute (KNDI). Dr. Okeyo issued a circular to accredited institutions introducing KENDSA and encouraging the formation of local chapters. Additional early guidance came from Prof. Ruth K. Oniang’o and other senior professionals in the field.

KENDSA was formally established in mid-to-late 2023 (approximately July–September), with its official public launch taking place at the Inaugural Scientific Conference in March 2024. George also writes as a columnist for The Standard Health on nutrition topics and has a background that includes pharmaceutical sciences, nutrition research, media engagement, and conference organisation.

#### Key Successes as KENDSA Official

- Founded and registered KENDSA as a national student body and built institutional chapters across Kenya.
- Successfully organised the Inaugural Scientific Conference (March 2024, University of Nairobi), the 2nd Annual Scientific Food and Nutrition Conference (March 2025, Egerton University), and subsequent national conferences.
- Drove strategic partnerships, resource mobilisation, webinars, and collaboration with KNDI and other stakeholders.
- Contributed scientific work, including the abstract “Integrating Nutrition and Dietetics into Lifestyle Medicine Protocols in Primary Healthcare Facilities: A Systematic Review and Meta-Analysis Protocol.”
- Elevated the visibility of nutrition and dietetics students through media engagement and professional advocacy.

#### Awards & Recognition

1. **Food and Nutrition Awards 2025 – Nutrition Media Excellence Award**

   Awarded by the Nutrition and Dietetics Academy (in collaboration with the Nutrition Association of Kenya). Recognised for outstanding contribution to raising public awareness about nutrition and dietetics through media engagement, storytelling, and accurate information dissemination.

2. **Annual Nutrition Excellence Awards (2026) – Nutrition Media Excellence / related recognition**

   Recognised at the Annual Nutrition Excellence Awards Dinner (held alongside the dissemination of the Kenya Nutrient Profile Model in 2026) for excellence in nutrition media and as President of KENDSA.

3. **Journal of Nutrition and Dietetics Nairobi Award – Category 4: Emerging Leader (Student Corporate Resources Mobilization – KENDSA)**

   Awarded at the 6th International Nutrition and Dietetics Scientific Conference 2026, held at Kisii University. Recognised for outstanding student leadership and corporate resource mobilisation that supported successful conference delivery and the growth of KENDSA.

#### What he values about KENDSA

The power of collective student leadership and the opportunity to create lasting impact by uniting nutrition and dietetics students across Kenya under one professional platform that bridges classroom learning with real-world practice.`,
      },
    },
    {
      title: "Vice President",
      text: "Supports the President by coordinating committees, overseeing program progress, and strengthening internal leadership.",
      // From the document "Ivys_Bio", a PDF that Evans supplied on 9 Dec 2026
      // with a portrait he had uploaded. The block at its head is left out:
      // her name, two lines under it, her photo and her own contact details,
      // which are not for the site and are written nowhere in this
      // repository. The biography is word for word under the document's own
      // heading, with the phrases she set in bold. The card has no line under
      // her name, because the lines in the head give professional titles: see
      // the content brief, section 4, for that and for what the client is to
      // confirm in the biography.
      holder: {
        name: "Ivy Njeri Njoroge",
        image: {
          id: "IMG-20261209-WA0003",
          alt: draft("Portrait of Ivy Njeri Njoroge"),
        },
        bio: `#### Full professional bio

Ivy Njeri Njoroge is a Nutritionist and Dietitian, a passionate **nutrition educator**, and a nationally recognised nutrition leader based in Nairobi, Kenya. She is pursuing a BSc in Food, Nutrition and Dietetics at Kenyatta University and serves as **Vice President of the Kenya Nutrition and Dietetics Students Association (KENDSA)**, having previously held the position of National MIYCN Officer. She has a unique interest in Reproductive, Maternal, Newborn, Child, and Adolescent Health and Nutrition (RMNCAH-N), with a steadfast commitment to improving nutrition outcomes across the critical **first 1,000 days of life**. She is also passionate about **holistic health** (nutrition and wellness), **nutrition advocacy**, and **leadership in healthcare**. Her slogan is “Nutritionists are the future doctors.”

Ivy is currently interning as a **Nutrition Educator and Advisor at Xana Life**, including in its pharmacy, where she creates public nutrition education content on healthy living and chronic disease prevention, supports community medical camps, and trains pharmacists in basic nutrition. She has also spoken as a panelist and on live sessions during commemorations of various health days, and has led awareness campaigns across a wide range of nutrition topics.

As Vice President of KENDSA, Ivy drives nutrition advocacy and partnerships, including the **3rd and 4th Annual KENDSA Food and Nutrition Conferences**. She has driven international collaborations with partners in Tanzania, Uganda, Ethiopia, Zambia, Zimbabwe, Nigeria and Rwanda, and under her leadership KENDSA won the **JND Nairobi Award for Resource and Student Mobilization** from KNDI in 2026. She was also the **Official Team Leader and Coach of Team Kenya** in the Pan-African Clinical Nutrition Quiz Competition 2026, an eight-country contest, where she led the team to **2nd place**.

A bold communicator and digital advocate, Ivy is the founder of **Ivy the Nutritionist**, a personal brand creating evidence-based content across Instagram, TikTok, LinkedIn, Facebook, and X. It makes nutrition accessible, relatable, and unapologetically African for mothers, caregivers, health professionals, and the general public. She is also the **co-founder of Fruits 4 Lyf**, a Nairobi fruit-wellness venture that pairs fruit packs with education-first nutrition guidance.

Ivy is a member of the **MILIRDARIO Nutrition and Health Research Journal Club**, where she works on research papers and projects on nutrition and health. She is a recipient of the **Young Student Leader of the Year 2026** award at the Golden Voice East Africa Awards. Her vision is an East Africa where every mother and child has access to the nutrition knowledge and care they deserve.`,
      },
    },
    {
      title: "Secretary General",
      text: "Oversees official documentation, records, and compliance to ensure smooth and accountable operations.",
      // Evans sent this profile and the portrait on 14 Dec 2026, as two PDFs.
      // The biography is the profile's text as written. The portrait is a
      // picture made in Cloudinary from the PDF Evans uploaded, at its own
      // size, 320 by 470px.
      holder: {
        name: "Brian Murithi",
        image: {
          id: "brian-murithi-portrait",
          alt: draft("Portrait of Brian Murithi"),
        },
        bio: `Brian Murithi is a dedicated student leader, public health advocate, and the Secretary General of the Kenya Nutrition and Dietetics Students Association (KENDSA). Driven by a commitment to elevating the nutrition and dietetics profession across Kenya, he works closely with the national executive team to drive inter-university coordination, streamline secretariat operations, strengthen member chapter engagement, and spearhead institutional partnerships alongside regulatory compliance initiatives.

Prior to assuming the role of Secretary General, Brian served KENDSA as the National Officer for Lifestyle Diseases and HIV, spearheading student-led awareness campaigns, capacity-building forums, and preventive health advocacy targeting non-communicable diseases and chronic care nutrition. His leadership journey is anchored by grassroots mobilization—having previously served as Vice President of the Kenyatta University Nutrition and Dietetics Students Association (KUNDSA), and currently serving as Vice Chair of the Organizing Committee for the National Conference on Health, Nutrition, Preventive Healthcare, and Food.

Beyond association governance, Brian is a B.Sc. Clinical Nutrition and Dietetics scholar at Kenyatta University and the Founder of OncoNutrix Integrated Health Care Center. He holds a unique clinical interest in Gastroenterology, Renal Nutrition, Oncology, Metabolic Health, and NCDs management. Through OncoNutrix, he translates complex clinical science into accessible, community-centered wellness—leading health education series and public engagements focused on preventive nutrition and holistic chronic care.

To Brian, KENDSA is more than a student organization; it is a vital incubator for national healthcare transformation. He deeply values its capacity to unite emerging professionals across institutions, amplify the student voice in health policy, and instill a culture of clinical excellence well before graduation.

An Aspiring Clinical Dietitian, Health Educator, Speaker, and Mental Health Advocate, Brian is a passionate Lifestyle and Preventive Medicine Enthusiast and Leader in Excellence. Continuously sharpening his clinical and entrepreneurial acumen, he is currently enrolled in the Jijali Entrepreneurship Leadership Training and actively contributes to the Mildradio Research and Journal Club—remaining steadfast in his mission to empower the next generation of nutritionists and dietitians across Kenya.`,
      },
    },
    {
      title: "Treasurer",
      text: "Manages financial planning, records, and reporting to ensure transparency and accountability.",
      // Evans sent this biography in two parts on 6 Dec 2026, the first with
      // the portrait, and gave the name between them. The first part stops
      // in the middle of its last sentence. In the second, "kendsa" was in
      // small letters once, and two points of the list had run together.
      holder: {
        name: "Stephen Arnold Kiplagat",
        note: "Co-Founder, Treasurer, Board Director & Elections Chair",
        image: {
          id: "WhatsApp_Image_2026-12-06_at_13.56.35",
          alt: draft("Portrait of Stephen Arnold Kiplagat"),
        },
        bio: `I am a Co-Founder and Treasurer of KENDSA, committed to building a strong, transparent, accountable and impactful organization. Through my leadership and dedication, I have played an active role in shaping KENDSA’s financial management, governance and institutional development.

#### My Bio & Achievements

Throughout my journey with KENDSA, I have contributed to several key organizational milestones, including

- **Financial Leadership:** Successfully overseeing the financial organization and coordination of three conferences and sponsorships
- **Financial Planning:** Developing, coordinating and implementing KENDSA’s financial plans and related financial management initiatives.
- **Governance & Leadership:** Serving as Chairperson of Elections, helping uphold fairness, transparency and democratic processes within the organization.
- **Board Leadership:** Serving as a Board Director, contributing to strategic decisions, organizational policies and the long-term growth [[TODO: the end of this sentence, which was cut off in the text Evans sent]]

#### What Do I Value About KENDSA?

What I value most about KENDSA is its ability to unite nutrition students around a common purpose and create an environment where ideas, talent and leadership can flourish. Looking back from where President Omollo and I begun from, we have solely accomplished these.

I value the sense of belonging, teamwork, professional networking, mentorship and opportunities for personal and professional growth that KENDSA creates. I particularly appreciate that it gives students a platform to move beyond the classroom, take responsibility, develop leadership skills and actively contribute to the advancement of nutrition and dietetics.

To me, KENDSA represents more than a student association. It is a community, a family, a platform for transformation and an opportunity to build something meaningful that will benefit present and future generations of nutrition professionals as these were the reasons for its inception by 2 brilliant minds.

#### Why Should Every Nutrition Student Join KENDSA?

Hear me out, every nutrition student should consider joining KENDSA because the journey towards becoming a competent nutrition professional should extend beyond academic qualifications.

KENDSA provides an opportunity to:

- **Build Professional Networks:** Connect with fellow nutrition students, graduates and professionals who share similar interests and career aspirations.
- **Develop Leadership Skills:** Take up responsibilities, participate in decision-making and discover your leadership potential.
- **Gain Practical Experience:** Participate in conferences, workshops, community activities and other initiatives that complement classroom learning.
- **Create Professional Opportunities:** Engage in mentorship, collaborations and networking opportunities that can support future career development.
- **Amplify Your Voice:** Contribute ideas, raise issues affecting nutrition students and participate in shaping the future of the profession.
- **Promote Nutrition Advocacy:** Become part of a collective effort to create awareness about nutrition, food security, healthy lifestyles and public health.
- **Build Lifelong Connections:** Develop friendships, professional relationships and a support system that can extend throughout your career.

I believe that every nutrition student deserves a platform where their voice matters, their potential is nurtured and their contribution makes a difference. KENDSA offers an opportunity to be part of that journey.

#### My Vision for KENDSA

Having laid a solid financial foundation for KENDSA, my vision is to see KENDSA grow into a financially sustainable, transparent, inclusive and influential organization that continues to empower nutrition students, strengthen professional networks and contribute meaningfully to the advancement of nutrition and dietetics.

I believe in building institutions, empowering people and creating a legacy that outlives individual leadership. For me, KENDSA is not just an organization to belong to; it is an organization worth building, serving and growing.`,
      },
    },
    {
      title: "Organizing Secretary",
      text: "Coordinates event planning and logistics to ensure smooth and effective program implementation.",
      // From the document "Joan_Organizing_sec-3", which Evans supplied on
      // 9 Dec 2026 with a portrait. The line under her name is the document's
      // "Third-Year Student | Chuka University", with a comma for the bar.
      // The document spells KENDSA out as "Kenya Nutritionists and Dietitians
      // Student Association", which is not the association's name, so her
      // opening sentence has the confirmed name here. Her six achievements
      // were a paragraph each and are a list. Evans uploaded the portrait
      // the same day.
      holder: {
        name: "Joan Wawira Muchiri",
        note: "Third-Year Student, Chuka University",
        image: {
          id: "IMG-20261209-WA0001",
          alt: draft("Portrait of Joan Wawira Muchiri"),
        },
        bio: `I am Joan Wawira Muchiri, a third-year Nutrition and Dietetics student at Chuka University and the Organizing Secretary of the Kenya Nutrition and Dietetics Students Association (KENDSA). I support the coordination of association activities, strengthen communication among students and mobilize members across the country. I am passionate about student leadership, professional growth and creating opportunities for collaboration beyond the classroom.

#### My bio & achievements

- **National Student Mobilization:** Mobilizing nutrition and dietetics students across Kenya to increase participation and strengthen unity within KENDSA.
- **Communication & Representation:** Strengthening communication channels between students and their institutional representatives, helping members stay informed and connected.
- **Webinar Coordination:** Coordinating educational webinars that support knowledge sharing and professional development in nutrition, dietetics and public health.
- **Nutrition & Health Awareness:** Coordinating activities for nutrition- and health-related awareness days, encouraging student involvement in advocacy and health promotion.
- **Conference Mobilization:** Mobilizing students from different institutions to attend the 2026 KNDI Conference, creating opportunities for professional exposure, networking and learning.
- **2027 National Conference Planning:** Contributing to preparations for the upcoming KENDSA National Conference, with a focus on bringing students together for learning, networking and collaboration.

#### What I love about KENDSA

I value KENDSA’s ability to unite nutrition and dietetics students from different institutions under a shared vision. It gives students a platform to exchange ideas, build professional networks, develop leadership skills and connect with practitioners and opportunities in the wider profession. Through conferences, webinars, mentorship and awareness initiatives, KENDSA helps students gain experiences that extend beyond their academic programmes. I especially appreciate the sense of community it creates and the opportunity for students to contribute to the future of nutrition and dietetics in Kenya.

#### A message to fellow students

I encourage every nutrition and dietetics student to make the most of KENDSA. Get involved, attend webinars and conferences, participate in awareness activities, share ideas and connect with students from other institutions. Whether your interests lie in clinical or community nutrition, food service management, research, public health or entrepreneurship, KENDSA offers opportunities to learn, contribute and grow.

**KENDSA is your platform, your network and your opportunity to be part of something bigger than your individual institution. Get involved, stay connected and help shape the future of our profession.**

#### My commitment

As Organizing Secretary, I am committed to strengthening national student engagement, improving coordination and fostering collaboration across institutions. I aspire to help build an organized, inclusive and impactful KENDSA where students feel represented, opportunities are accessible and participation contributes to the growth of future nutrition and dietetics professionals.`,
      },
    },
    {
      title: "Secretary – Public Relations & Media Affairs",
      text: "Leads public relations and communications to enhance visibility, engagement, and KENDSA’s public image.",
      // From the document "Elaine_Kagai_KENDSA_Leadership_Bio_Final", which
      // Evans supplied. He uploaded the portrait afterwards, as "secretary".
      // It is a cut-out with no background of its own.
      holder: {
        name: "Elaine Kagai",
        image: {
          id: "file_000000002e40820b8b6e04601eaac09e",
          alt: draft("Portrait of Elaine Kagai"),
        },
        bio: `#### Biography

Elaine Kagai is a Foods, Nutrition and Dietetics student at Egerton University and the Secretary for Public Relations and Media Affairs of the Kenya Nutrition and Dietetics Students Association (KENDSA), a position she has held since 2025. Currently serving her second year in the association’s leadership, she is passionate about strategic communication, digital media, creative storytelling and strengthening the visibility of nutrition and dietetics among students and the wider professional community.

#### Leadership, contributions and achievements

In her role at KENDSA, Elaine supports the association’s communication and public-facing engagement across its digital platforms. She manages the dissemination of information through WhatsApp groups and channels, Instagram, Facebook, LinkedIn and TikTok, helping members and other audiences stay informed about association activities, announcements and opportunities. She also manages KENDSA’s TikTok account, contributing to the association’s short-form video content and its engagement with a wider digital audience.

She has taken an active role in strengthening KENDSA’s digital presence, including establishing the association’s Facebook account and contributing to more consistent and engaging activity across its social media platforms. Through this work, she has helped expand the association’s online visibility and grow its audience.

Elaine contributes to KENDSA’s visual communication and media production. She designs promotional posters for webinars, panel discussions, conferences and other association activities, and creates video content to publicise and document these engagements. Her creative materials are shared through KENDSA’s official social media platforms, supporting a recognisable and engaging public identity for the association.

Beyond day-to-day communication, Elaine has been involved in planning the 2nd, 3rd and 4th KENDSA Scientific Food and Nutrition Conferences. These experiences have given her opportunities to contribute to major association initiatives and engage with the wider student and professional nutrition community. She also collaborates with universities in Kenya, across Africa and beyond, building connections and supporting communication across institutions.

#### Previous leadership experience

Elaine’s student leadership journey began at Egerton University, where she represented EUNADSA as a class representative during her second year of study. She subsequently served as Vice President of the Egerton University Nutrition and Dietetics Students Association (EUNADSA) from 2024 to 2025. These roles provided a foundation in student representation, leadership and collaboration, and strengthened her commitment to contributing to the growth and visibility of nutrition and dietetics.

#### What KENDSA means to her

Having joined KENDSA while in her third year at Egerton University, Elaine values the association as a platform that has contributed significantly to her personal and professional growth. Through her leadership experience, she has developed creativity, leadership and networking skills, while gaining opportunities to connect and collaborate with fellow students and institutions beyond her university.

She appreciates KENDSA’s ability to bring nutrition and dietetics students together, create professional development opportunities and provide a space for meaningful engagement within the field. Looking ahead, she hopes to see KENDSA extend its reach to more universities and become an increasingly recognised platform for advocating accurate, evidence-based nutrition information and promoting the value of the nutrition and dietetics profession.

> “I believe in using communication, creativity and collaboration to amplify student voices, strengthen the nutrition community and make accurate nutrition information more accessible.”`,
      },
    },
    // Not one of the six roles in the client's presentation. The post comes
    // from the holder's own biography, the document
    // "Njoroge_Hilda_-_Professional_Biography", which Evans supplied on
    // 9 Dec 2026 with a portrait. He uploaded the portrait the same day. The
    // document's subtitle, "Personal Secretary to the President, KENDSA", is
    // the role's title, without ", KENDSA". The client gave no line on what
    // the role does, so that line is a draft made from the biography. The
    // biography is word for word, without the line "Dec 6, 2026 · @Dr.Hilda"
    // under its title. Its last line was in italics and is set as a
    // quotation, as Elaine Kagai's is.
    {
      title: "Personal Secretary to the President",
      text: draft(
        "Links the President’s office with the wider membership: manages correspondence, coordinates schedules and meetings, keeps accurate records, and sees that decisions are communicated clearly and followed through.",
      ),
      holder: {
        name: "Njoroge Hilda",
        image: {
          id: "IMG-20261209-WA0002",
          alt: draft("Portrait of Njoroge Hilda"),
        },
        bio: `#### Biography

Njoroge Hilda is a Nutrition and Dietetics student at the Technical University of Kenya and serves as Personal Secretary to the President of KENDSA. She is a dependable, organized and people-focused young leader who believes that strong student communities are built on clear communication, accountability and a willingness to serve.

As Personal Secretary, Hilda is the link between the President’s office and the wider membership. She manages correspondence, coordinates schedules and meetings, keeps accurate records and ensures that decisions made at the top are communicated clearly and followed through. Her attention to detail and calm, professional manner help the leadership team run efficiently and make members feel heard and informed.

Hilda is also an active member of TUKNDSA, the association for nutrition and dietetics students at her university. Through it, she is part of a community of future nutrition professionals who share her passion for improving health and well-being. Balancing her studies with leadership at both the university and national level has strengthened her discipline, time management and teamwork.

#### What KENDSA Means to Hilda

For Hilda, KENDSA is more than an association. It is a family, a training ground and a platform for purpose. It is where she has learned that leadership is not about titles but about showing up, listening and getting things done for others.

Working closely with the President has taught her professionalism, responsibility and the value of every role in a team, however behind the scenes. As a future dietitian, she sees KENDSA as the place where classroom knowledge meets real-world impact and where her voice and her work matter.

#### Why Students Should Join KENDSA

Hilda encourages every student to be part of KENDSA because:

- **It builds real skills.** Members gain hands-on experience in leadership, communication, organization and teamwork that classrooms alone cannot provide.
- **It opens doors.** KENDSA connects students with peers, mentors and opportunities that can shape their careers.
- **It gives students a voice.** Members take part in shaping the issues, events and decisions that affect them.
- **It offers belonging.** In a busy university life, KENDSA provides a supportive community where every student is welcome.

> “Great careers are built on knowledge, but great futures are built on community. Join KENDSA and grow with us.”`,
      },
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
      // George Omollo sent Lavyne's biography (a Word file) on 15 Dec 2026,
      // with no photo yet. It is as she wrote it, without the heading lines.
      officer: {
        name: "Lavyne Nambuye Wasike",
        note: "Technical University of Kenya, Year 4",
        bio: `Lavyne Nambuye Wasike is a fourth-year Human Nutrition and Dietetics student at the Technical University of Kenya and has served in KENDSA for two years. She currently serves as the National Officer for the Standing Committee on Lifestyle Diseases and HIV, having previously served as a Local Officer for Maternal, Infant and Child Nutrition (MICN).

During her service, Lavyne has contributed to student and professional nutrition engagement through health education initiatives, webinars, nutrition awareness activities and medical camp participation. Her contributions include supporting discussions and activities on hypertension, type 2 diabetes and renal nutrition; participating in the organisation of Renal Nutrition Week activities; contributing to KENDSA's annual 'From Farm to Plate' event; taking part in the Africa Nutrition Quiz; and participating in four medical camps. She has also been involved in student-led nutrition engagement through the establishment and leadership of the Technical University of Kenya Nutrition and Dietetics Students Association (TUKNDSA).

What she values most about KENDSA is the opportunity to learn beyond the classroom, connect with nutrition and dietetics students and professionals from different institutions, and translate nutrition knowledge into practical community service. She appreciates the organisation's platform for leadership development, professional networking, teamwork, knowledge sharing and meaningful contribution to public health.`,
      },
    },
    {
      name: "Nutrition Education",
      points: [
        "Strengthen nutrition literacy and address emerging nutrition challenges for professional and community advocacy.",
        "Hosted nutrition webinars reaching over 100 participants locally and internationally.",
        "Promoted informed dialogue on national nutrition issues.",
      ],
      // Nicole's biography (a Word file) and photo (a PDF) came from George
      // Omollo on 15 Dec 2026. The biography is as written, with her
      // headings turned into small headings. The portrait is page 1 of the
      // PDF, made into a picture in Cloudinary.
      officer: {
        name: "Nicole Stacy Ojiambo",
        note: "Kenyatta University, 2026/2027 year of service",
        image: {
          id: "nicole-stacy-ojiambo-portrait",
          alt: draft("Portrait of Nicole Stacy Ojiambo"),
        },
        bio: `Nicole Stacy Ojiambo is a third-year student at Kenyatta University, where she is pursuing her academic and leadership journey with a strong interest in nutrition education, advocacy and service. She currently serves as the National Officer for the Standing Committee on Nutrition Education (SCONE). In addition, she holds several student leadership roles: the 9th Female Delegate of the School of Public Health and Applied Sciences and the Vice Chairperson of the Kenyatta University Western Students Association.

During the 2026/2027 KENDSA year of service, Nicole has been committed to strengthening nutrition education, encouraging student participation and creating opportunities for learning and collaboration. Her work through SCONE has focused on making nutrition knowledge accessible, practical and relevant to students and the wider community.

#### Leadership and key achievements

- **Weekly SCONE webinars and awareness posters:** Organised and facilitated weekly webinars exploring a variety of nutrition-related topics accompanied by awareness posters with similar information, with reports compiled and presented monthly to document discussions, learning and progress.
- **Collaborative learning initiatives:** Organised joint webinars with other committees, including an Integrated Management of Acute Malnutrition (IMAM) webinar conducted in collaboration with the Maternal and Infant and Young Child Nutrition Committee.
- **Community nutrition outreaches:** Organised SCONE outreaches in partnership with KUNDSA during the Kenyatta University Culture Week Festival. These outreaches strengthened opportunities for one-on-one nutrition education and direct engagement with students.
- **Student mobilisation and recruitment:** Mobilised and tried convincing first- and second-year students into KENDSA in her capacity as a School Delegate, helping to build awareness, participation and continuity within the association.

#### What I love about KENDSA

What Nicole values most about KENDSA is the opportunity it provides to translate theoretical nutrition knowledge into meaningful practical action. The association creates room to apply what one learns in class, gain new knowledge and grow professionally within the nutrition field. It also offers an interactive environment in which members can exchange ideas, collaborate and build meaningful networks with fellow students and emerging professionals.

Through her roles and experiences, Nicole remains passionate about promoting nutrition education, empowering students and contributing to initiatives that make a positive difference in the university community and beyond.`,
      },
    },
    {
      name: "Maternal, Infant & Child Nutrition",
      points: [
        "Promote optimal nutrition across the lifecycle, especially during pregnancy and early childhood.",
        "Strengthened awareness of the importance of the first 1,000 days of life.",
        "Promoted interdisciplinary dialogue and visibility of student-led maternal and child health advocacy.",
      ],
      // George Omollo sent Tara's biography (a Word file) and portrait (a PDF)
      // on 15 Dec 2026, and Evans uploaded the portrait. The biography is as
      // she wrote it. The portrait is page 1 of that PDF, made into a picture
      // in Cloudinary, 1000px wide.
      officer: {
        name: "Tara Wangui Njoroge",
        note: "Kenyatta University, 2026 year of service",
        image: {
          id: "tara-wangui-njoroge-portrait",
          alt: draft("Portrait of Tara Wangui Njoroge"),
        },
        bio: `My name is Tara Wangui Njoroge. I am a Year 2 student at Kenyatta University and a National Officer for Maternal, Infant and Child Nutrition in KENDSA, serving in the 2026 year of service.

I am also the current Second Year Class Representative at Kenyatta University and the Second Year Representative in KUNDSA.

As a National Officer, I successfully conducted Breastfeeding Week 2026, an achievement I am proud of as part of our work to promote the nutrition of mothers, infants and children.

What I like about KENDSA is that it brings together nutrition and dietetics students from across the country. It gives us a platform to turn what we learn in class into real action, from community outreach to awareness campaigns, while growing in leadership, teamwork and service. Serving as a national officer has strengthened my passion for improving maternal, infant and child nutrition in Kenya.`,
      },
    },
    // George Omollo said on 15 Dec 2026 that this committee was missing, and
    // sent its ten roles on 16 Dec 2026. They are as he wrote them.
    {
      name: "Public Health",
      points: [
        "Advocate for nutrition sensitive policies",
        "Build strategic partnerships",
        "Promote public nutrition awareness",
        "Improve community food environments",
        "Coordinate public health nutrition campaigns",
        "Promote preventive healthcare",
        "Organize public health education programmes",
        "Support community based nutrition interventions",
        "Promote research and evidence based practice",
        "Strengthen public health advocacy and collaboration among nutrition professionals",
      ],
      // Daniel's portfolio (a PDF) and passport photo (a PDF) came from
      // George Omollo on 15 Dec 2026. The text is as written, in short parts.
      // Where it named KENDSA as the "Kenya Nutritionists and Dietitians
      // Students Association", that is KNDI's kind of name, so it is
      // given here as KENDSA's own name.
      officer: {
        name: "Daniel Mutua Muthui",
        note: "Kenyatta University, 2026 year of service",
        image: {
          id: "daniel-mutua-portrait",
          alt: draft("Portrait of Daniel Mutua Muthui"),
        },
        bio: `Daniel Mutua Muthui is a fourth-year BSc Food, Nutrition and Dietetics student at Kenyatta University and the National Standing Officer for Public Health in KENDSA, in the 2026 year of service.

#### Leadership roles and responsibilities

I serve as the National Standing Officer for Public Health at the Kenya Nutrition and Dietetics Students Association (KENDSA), where I lead the Public Health Committee. My responsibilities include coordinating national public health nutrition initiatives, spearheading educational webinars, facilitating professional discussions and promoting nutrition awareness and health advocacy among students and the wider community.

I also serve as the Organizing Secretary of the Kenyatta University Nutrition and Dietetics Students Association (KUNDSA).

#### Key achievements and contributions at KENDSA

As a key coordinator, I have played an instrumental role in planning, organizing and delivering several national educational webinars covering diverse areas of nutrition and public health, including:

- Iron Banking
- Interdisciplinary Care: Nutrition in Integrated Care
- Food for Joints: A Nutritional Approach to Arthritis
- Geriatric Nutrition: Preventing Malnutrition and Promoting Healthy Ageing
- Neuronutrition and Cognitive Reserve: The MIND Diet
- Obesity: The Silent Driver of Lifestyle Diseases
- Global Protein Security

I also played a key coordination role in the World Diabetes Day national panel discussion, bringing together experienced nutrition professionals to explore the often-overlooked challenges of diabetes management.

Beyond my leadership responsibilities, I was featured in the KENDSA Student Spotlight in recognition of my contributions to nutrition advocacy. I was also part of the Team Kenya delegation at the Pan-African Nutrition Quiz Competition, where we emerged as runners-up. I am passionate about translating nutrition science into practical public health interventions and creating platforms that connect students with experienced professionals.

#### What I love about KENDSA

I love KENDSA because it provides a platform for professional growth, leadership development, mentorship, networking and collaboration. Most importantly, it creates opportunities for nutrition and dietetics students to move beyond classroom knowledge, develop their leadership potential and actively contribute to improving public health in our communities.`,
      },
    },
  ],
  // The first eight, with what each partnership covers, are the client's of
  // 3 Dec 2026. The rest came as logos only, on 13 Dec 2026, so they have no
  // such line: each is named as its logo names it. The name is shown under
  // the logo, so the logo's description is left empty. The logos are in
  // public/brand/partners, cleared of the backdrop around them and trimmed,
  // the artwork itself unchanged.
  partners: [
    {
      name: "Makerere University (MUHUNSA)",
      text: "Research partnerships & public health campaigns",
      logo: { id: "/brand/partners/muhunsa.jpg", alt: "" },
    },
    {
      name: "Chalimbana University (CHAUFOSNA)",
      text: "Student exchange programs & joint publications",
      logo: { id: "/brand/partners/chaufosna.jpg", alt: "" },
    },
    {
      name: "University of Ibadan (ANSS)",
      text: "Policy dialogue & cultural exchange initiatives",
      logo: { id: "/brand/partners/anss.jpg", alt: "" },
    },
    {
      name: "Levy Mwanawasa Medical University, Zambia",
      text: "Technical webinars & leadership exchange programs",
      logo: { id: "/brand/partners/lmmu.jpg", alt: "" },
    },
    {
      name: "University of Karachi, Department of Human Nutrition, Pakistan",
      text: "Academic collaboration & cross-continental knowledge sharing",
      logo: { id: "/brand/partners/university-of-karachi.jpg", alt: "" },
    },
    {
      name: "Hawassa University (HU-NAFSSA)",
      text: "Nutrition research engagement & student scientific exchange",
      logo: { id: "/brand/partners/hunafssa.jpg", alt: "" },
    },
    {
      name: "European Network of Dietetic Students (ENDietS)",
      text: "Global mentorship, professional networking & international exposure",
      logo: { id: "/brand/partners/endiets.jpg", alt: "" },
    },
    {
      name: "Institute of Food Technologists Student Association (IFTSA)",
      text: "Africa Community Session",
      logo: { id: "/brand/partners/iftsa.jpg", alt: "" },
    },
    {
      name: "Nutrition and Dietetics Students’ Society of Uganda (NADSSU)",
      text: "",
      logo: { id: "/brand/partners/nadssu.jpg", alt: "" },
    },
    {
      name: "Zimbabwe Nutrition Association (ZimNA)",
      text: "",
      logo: { id: "/brand/partners/zimna.jpg", alt: "" },
    },
    {
      name: "Kamuzu University of Health Sciences (NADSA-KUHeS)",
      text: "",
      logo: { id: "/brand/partners/nadsa-kuhes.jpg", alt: "" },
    },
    {
      name: "University of Zimbabwe (UZNDSA)",
      text: "",
      logo: { id: "/brand/partners/uzndsa.jpg", alt: "" },
    },
    {
      name: "Rwanda Nutritionist Students Association (RNSA)",
      text: "",
      logo: { id: "/brand/partners/rnsa.jpg", alt: "" },
    },
    {
      name: "Tanzania Clinical Nutrition and Dietetics Students Association (TACNUDISA)",
      text: "",
      logo: { id: "/brand/partners/tacnudisa.jpg", alt: "" },
    },
    // Institutions whose logos Evans sent on 14 Dec 2026, with the partners:
    // George Omollo asked for them. Name and logo only, with no claim on what
    // each partnership covers. Each logo had a Google Lens button over a blank
    // corner of the screenshot, which was removed; the artwork is as sent.
    {
      name: "University of Nairobi",
      text: "",
      logo: { id: "/brand/partners/university-of-nairobi.jpg", alt: "" },
    },
    {
      name: "Egerton University",
      text: "",
      logo: { id: "/brand/partners/egerton-university.jpg", alt: "" },
    },
    {
      name: "Kenyatta University",
      text: "",
      logo: { id: "/brand/partners/kenyatta-university.jpg", alt: "" },
    },
    {
      name: "Chuka University",
      text: "",
      logo: { id: "/brand/partners/chuka-university.jpg", alt: "" },
    },
    {
      name: "Kenya Medical Training College (KMTC)",
      text: "",
      logo: { id: "/brand/partners/kmtc.jpg", alt: "" },
    },
    {
      name: "Karatina University",
      text: "",
      logo: { id: "/brand/partners/karatina-university.jpg", alt: "" },
    },
    {
      name: "Mount Kenya University",
      text: "",
      logo: { id: "/brand/partners/mount-kenya-university.jpg", alt: "" },
    },
    {
      name: "Kenya Methodist University (KEMU)",
      text: "",
      logo: { id: "/brand/partners/kenya-methodist-university.jpg", alt: "" },
    },
    {
      name: "Technical University of Kenya (TUK)",
      text: "",
      logo: {
        id: "/brand/partners/technical-university-of-kenya.jpg",
        alt: "",
      },
    },
    {
      name: "Machakos University",
      text: "",
      logo: { id: "/brand/partners/machakos-university.jpg", alt: "" },
    },
    {
      name: "The Nairobi National Polytechnic",
      text: "",
      logo: { id: "/brand/partners/nairobi-national-polytechnic.jpg", alt: "" },
    },
    // The seven that Evans asked to use as sent, with the Google Lens button
    // taken off. The button had covered a corner of some of the artwork: the
    // K of Kisii's name (so only its crest is shown), the F of Maseno's motto,
    // and a small part of the Bumbe and Masinde Muliro logos.
    {
      name: "Kisii University",
      text: "",
      logo: { id: "/brand/partners/kisii-university.jpg", alt: "" },
    },
    {
      name: "Maseno University",
      text: "",
      logo: { id: "/brand/partners/maseno-university.jpg", alt: "" },
    },
    {
      name: "Jomo Kenyatta University of Agriculture and Technology (JKUAT)",
      text: "",
      logo: { id: "/brand/partners/jkuat.jpg", alt: "" },
    },
    {
      name: "Masinde Muliro University of Science and Technology (MMUST)",
      text: "",
      logo: { id: "/brand/partners/masinde-muliro-university.jpg", alt: "" },
    },
    {
      name: "Bumbe National Polytechnic",
      text: "",
      logo: { id: "/brand/partners/bumbe-national-polytechnic.jpg", alt: "" },
    },
    {
      name: "The Kabete National Polytechnic",
      text: "",
      logo: { id: "/brand/partners/kabete-national-polytechnic.jpg", alt: "" },
    },
    {
      name: "Kabarak University",
      text: "",
      logo: { id: "/brand/partners/kabarak-university.jpg", alt: "" },
    },
  ],
  // Sponsors, apart from the partners since 13 Dec 2026, when the client
  // said they had been combined. They are the nine organisations whose logos
  // came on their own, not the student and professional bodies. Evans
  // confirmed the list on 14 Dec 2026, KNDI, ATRI and NRDC included, and
  // gave Shalina's full name.
  sponsors: [
    {
      name: "Brookside",
      text: "",
      logo: { id: "/brand/partners/brookside.png", alt: "" },
    },
    {
      name: "Shalina Healthcare Kenya Limited",
      text: "",
      logo: { id: "/brand/partners/shalina.png", alt: "" },
    },
    {
      name: "Kenya Nutritionists and Dieticians Institute (KNDI)",
      text: "",
      logo: { id: "/brand/partners/kndi.png", alt: "" },
    },
    {
      name: "Ageng’a Training & Research Institute (ATRI)",
      text: "",
      logo: { id: "/brand/partners/atri.png", alt: "" },
    },
    {
      name: "Tims Nutrition Consultancy",
      text: "",
      logo: { id: "/brand/partners/tims-nutrition-consultancy.png", alt: "" },
    },
    {
      name: "Surgipharm",
      text: "",
      logo: { id: "/brand/partners/surgipharm.png", alt: "" },
    },
    {
      name: "Oncotrition Healthcare",
      text: "",
      logo: { id: "/brand/partners/oncotrition.png", alt: "" },
    },
    {
      name: "Your Diet Boy",
      text: "",
      logo: { id: "/brand/partners/your-diet-boy.png", alt: "" },
    },
    {
      name: "Nutrition for Refugee & Displaced Communities (NRDC)",
      text: "",
      logo: { id: "/brand/partners/nrdc.png", alt: "" },
    },
    // Evans sent this logo on 14 Dec 2026 with no words. Soy Afric is a
    // company, so it is listed with the sponsors: Evans is asked to confirm.
    {
      name: "Soy Afric",
      text: "",
      logo: { id: "/brand/partners/soyafric.jpg", alt: "" },
    },
    // George Omollo sent these five logos on 14 Dec 2026, each marked
    // "Sponsor". Names are as printed on the logos.
    {
      name: "Stanbic Bank",
      text: "",
      logo: { id: "/brand/partners/stanbic.jpg", alt: "" },
    },
    {
      name: "RUFORUM",
      text: "",
      logo: { id: "/brand/partners/ruforum.jpg", alt: "" },
    },
    {
      name: "TAGDev 2.0",
      text: "",
      logo: { id: "/brand/partners/tagdev.jpg", alt: "" },
    },
    {
      name: "CESAAM, Egerton University",
      text: "",
      logo: { id: "/brand/partners/cesaam.jpg", alt: "" },
    },
    {
      name: "Ministry of Health",
      text: "",
      logo: { id: "/brand/partners/ministry-of-health.jpg", alt: "" },
    },
  ],
  // Who held the main offices each year, as Evans sent it on 14 Dec 2026 from
  // the client. Spellings are as in his message, which differ in places from
  // the certificates and biographies: see the content brief.
  leadershipHistory: [
    {
      year: "2023/2024",
      officers: [
        {
          name: "Bret Mureithi",
          position: "Vice President",
          institution: "Kabarak University",
        },
        {
          name: "Sharon Jepkorir",
          position: "Secretary General",
          institution: "Kabarak University",
        },
        {
          name: "Elleanor Ebagole",
          position: "Organizing Secretary",
          institution: "Kenya Medical Training College",
        },
      ],
    },
    {
      year: "2024/2025",
      officers: [
        {
          name: "Raphael Obego",
          position: "Vice President",
          institution: "University of Nairobi",
        },
        {
          name: "Amos Kamau",
          position: "Secretary General",
          institution: "Kiambu National Polytechnic",
        },
        {
          name: "Erick Maina",
          position: "Organizing Secretary",
          institution: "Kenya Medical Training College",
        },
      ],
    },
    {
      year: "2025/2026",
      officers: [
        {
          name: "Sylvia Anami",
          position: "Vice President",
          institution: "Kenyatta University",
        },
        {
          name: "Fidelis Siteiyan",
          position: "Secretary General",
          institution: "Jomo Kenyatta University of Agriculture and Technology",
        },
        {
          name: "Francis Lantei",
          position: "Secretary General",
          institution: "Kenyatta University",
        },
        {
          name: "Mary Makena",
          position: "Organizing Secretary",
          institution: "Masinde Muliro University",
        },
        {
          name: "Elaine Kagai",
          position: "Public Relations Officer",
          institution: "Egerton University",
        },
      ],
    },
    {
      year: "2026/2027",
      officers: [
        {
          name: "Ivy Njeri",
          position: "Vice President",
          institution: "Kenyatta University",
        },
        {
          name: "Brian Muriithi",
          position: "Secretary General",
          institution: "Kenyatta University",
        },
        {
          name: "Joan Wawira",
          position: "Organizing Secretary",
          institution: "Chuka University",
        },
        {
          name: "Elaine Kagai",
          position: "Public Relations Officer",
          institution: "Egerton University",
        },
        {
          name: "Hilda Njoroge",
          position: "Executive’s Personal Assistant",
          institution: "Technical University of Kenya",
        },
      ],
    },
  ],
  // The officials of 2024/2025, from the client's spreadsheet of 14 Dec 2026.
  // Names, positions and institutions only: the sheet also held personal email
  // addresses and phone numbers, which never go in this repository. Spelling and
  // capital letters were tidied; the positions are as the client wrote them.
  officials: [
    {
      name: "George Omollo",
      position: "Founder and President",
      institution: "Kenyatta University",
    },
    {
      name: "Obego Raphael",
      position: "Vice President",
      institution: "University of Nairobi",
    },
    {
      name: "Amos Kamau",
      position: "Secretary General",
      institution: "Kiambu National Polytechnic",
    },
    {
      name: "Arnold Kiplagat",
      position: "Treasurer",
      institution: "Kenyatta University",
    },
    {
      name: "Maina Erick",
      position: "Organizing Secretary",
      institution: "Kenya Medical Training College",
    },
    {
      name: "Fidelis Seteiyian",
      position: "Secretary, Public Relations and Media Affairs",
      institution: "Jomo Kenyatta University of Agriculture and Technology",
    },
    {
      name: "Wairimu Rukahu",
      position:
        "National Officer, Standing Committee on Maternal and Child Nutrition",
      institution: "Mount Kenya University",
    },
    {
      name: "Sharon Tallam",
      position: "National Officer, Standing Committee on Public Health",
      institution: "University of Eastern Africa Baraton",
    },
    {
      name: "Johnmark Ogutu",
      position: "National Officer, Standing Committee on Nutrition Education",
      institution: "Egerton University",
    },
    {
      name: "Ruthcaro Wambui",
      position:
        "National Officer, Standing Committee on Lifestyle Diseases and HIV",
      institution: "University of Nairobi",
    },
    {
      name: "Edwin Onyango",
      position: "National Officer, Standing Committee on Research",
      institution: "Kenyatta University",
    },
    {
      name: "Dorcas Nkatha",
      position: "Local Officer, Public Relations and Media Committee",
      institution: "Mount Kenya University",
    },
    {
      name: "Emewae Lawrence Achuka",
      position: "Maseno University Representative",
      institution: "Maseno University",
    },
    {
      name: "Georgian Scavian",
      position: "University of Nairobi Representative",
      institution: "University of Nairobi",
    },
    {
      name: "Ian Miheso",
      position: "Elections Committee",
      institution: "University of Nairobi",
    },
    {
      name: "Mirriam Mwikali",
      position: "Kenyatta University Representative",
      institution: "Kenyatta University",
    },
    {
      name: "Simon Mbugua",
      position: "Chuka University Representative",
      institution: "Chuka University",
    },
    {
      name: "Tina Alai",
      position: "University of Nairobi Representative",
      institution: "University of Nairobi",
    },
    {
      name: "Darlene Owori",
      position: "Mount Kenya University Representative",
      institution: "Mount Kenya University",
    },
    {
      name: "Qatra Mohamednur Hassan",
      position: "Local Officer, Nutrition Education Committee",
      institution: "Kenya Medical Training College",
    },
    {
      name: "Maryann Kanyi",
      position: "Local Officer, Lifestyle Diseases and HIV Committee",
      institution: "Jomo Kenyatta University of Agriculture and Technology",
    },
    {
      name: "Mary Makena",
      position: "Masinde Muliro University Representative",
      institution: "Masinde Muliro University",
    },
    {
      name: "Sylvia Biyaki",
      position: "University of Nairobi Representative",
      institution: "University of Nairobi",
    },
    {
      name: "Veronicah Ngina",
      position: "Elections Committee",
      institution: "Mount Kenya University",
    },
    {
      name: "Grace Waithera",
      position: "Elections Committee",
      institution: "Mount Kenya University",
    },
    {
      name: "Henry Rehema",
      position: "Elections Committee",
      institution: "Kenya Methodist University",
    },
    {
      name: "Sylvia Anami",
      position: "Local Officer, Nutrition Education",
      institution: "Kenyatta University",
    },
    {
      name: "Frankline Mogambi",
      position: "Chuka University Representative",
      institution: "Chuka University",
    },
    {
      name: "Dianah Bundi",
      position: "Elections Committee",
      institution: "University of Eastern Africa Baraton",
    },
    {
      name: "Robert Ojina",
      position: "Masters Nutrition Representative",
      institution: "Mount Kenya University",
    },
    {
      name: "Kiplangat Solomon Bett",
      position: "Kabete National Polytechnic Representative",
      institution: "Kabete National Polytechnic",
    },
    {
      name: "Mirriam Chepkemoi",
      position: "Local Officer, Public Health Committee",
      institution: "Jomo Kenyatta University of Agriculture and Technology",
    },
    {
      name: "Elleanor Ebagole",
      position: "Elections Committee",
      institution: "Kenya Medical Training College",
    },
    {
      name: "Okoth Vivian",
      position: "Dedan Kimathi University Representative",
      institution: "Dedan Kimathi University of Technology",
    },
  ],
};
