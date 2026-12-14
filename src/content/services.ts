import { about } from "./about";
import { draft } from "./draft";
import type { Service } from "./types";

// What KENDSA does: eight entries, in the order of docs/CONTENT_BRIEF.md,
// section 3. The titles and the facts are the client's. Each summary and
// description was put together from those facts, so it is marked as a draft
// until the client approves it. Lines in `points` with no wrapper are the
// client's own wording.
//
// Left out until the client answers (brief, section 11): the mentorship
// programme. The first conference's theme and sub-themes are as George Omollo
// sent them again on 14 Dec 2026; the client's other documents give it
// differently (brief, section 6).
export const services: Service[] = [
  {
    slug: "annual-conference",
    title: "Annual Scientific Conference",
    summary: draft(
      "A national scientific conference for nutrition and dietetics students, held every March since 2024.",
    ),
    description: draft(
      `KENDSA has held a national scientific conference for students of nutrition and dietetics every March since 2024. Students present their research at it.

**4th conference: Kisii University, 3 and 4 March 2027.** Theme: "Nutrition in Transition: Advancing Climate-Resilient Food Systems, Precision Therapeutics, Sustainable Financing, and Future-Ready Practice". The call for abstracts lists the six sub-themes.

**3rd conference: Kenyatta University, 6 and 7 March 2026.** Theme: "The Triple Burden of Malnutrition: Addressing Undernutrition, Overnutrition/Obesity and Micronutrient Deficiencies for Holistic Health". Sub-themes:

- Epidemiology of the triple burden in LMICs and Kenya
- Integrated approaches to wasting, stunting and obesity
- Intergenerational effects and long-term health outcomes
- Policy, governance and accountability for unified action

**2nd conference: Egerton University, 7 and 8 March 2025.** Theme: "Nutrition and Technology: A Digital Revolution in Dietary Health". Sub-themes:

- Enhancing agricultural productivity through precision farming and data analytics
- Agri-nutrition and food security
- The use of technology in nutrition education
- Digital health tools for nutrition intervention

**1st conference: University of Nairobi, Upper Kabete Campus, 8 March 2024.** Over 1,086 participants (886 in-person, 200 virtual). Theme: "Transforming Nutrition Education and Practice for Sustainable Health and Well-Being". Sub-themes:

- Biotechnology and food safety
- Integrating nutrition into primary care practices
- Opportunities for nutrition professionals in diverse settings
- Nutrition interventions for equitable health outcomes
- Sustainable agriculture practices`,
    ),
    link: {
      label: draft("Read the call for abstracts"),
      href: "/news/call-for-abstracts-2027",
    },
    // The client's poster for the 2027 conference, which is also attached to
    // its notice. Evans asked for it on the home page's first card on
    // 6 Dec 2026. The description gives only what the poster says.
    image: {
      id: "conference-theme-poster",
      alt: draft(
        "Poster of the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards, 3 and 4 March 2027 at Kisii University",
      ),
    },
  },
  {
    slug: "webinars",
    title: "Webinars and Professional Development",
    summary: draft(
      "Online sessions with experts in nutrition and dietetics. 22 were held in 2024.",
    ),
    description: draft(
      `KENDSA holds online sessions with experts in nutrition and dietetics. It conducted 22 webinars in 2024, on maternal and child health, lifestyle diseases, public health, research and nutrition education.

"Inspiring the Next Generation" was a week-long interactive session, held from 2 to 10 July 2024. A LinkedIn Live session, "Closing the Gap: Breastfeeding Support for All", attracted 120+ live viewers.

Topics in 2024:`,
    ),
    points: [
      "Ketogenic Diets in Neurological Disorders",
      "Nutrition in Mental Health",
      "Addressing Micronutrient Deficiencies",
      "Nutrition in Bariatric Surgery",
      "Use of Case Studies in Management, Training and Practice",
      "Drug – Nutrient Interaction",
    ],
  },
  {
    slug: "research",
    title: "Research Engagement",
    summary: draft(
      "Helping students take part in research, from writing abstracts to presenting at the conference.",
    ),
    description: draft(
      "KENDSA helps students to take part in research, from writing an abstract to presenting their work. It held an abstract-writing session in December 2024, and students present at the annual conference.",
    ),
  },
  {
    slug: "leadership",
    title: "Leadership Development",
    summary: draft(
      "Recognising and developing student leaders at national and chapter level.",
    ),
    description: draft(
      "KENDSA recognises and develops student leaders at national and chapter level.",
    ),
    points: [
      "Officially issued Certificates of Leadership to all 57 KENDSA National & Chapter Leaders",
    ],
    // The certificates Evans uploaded to Cloudinary on 13 Dec 2026, as PDFs.
    // Claude made a picture of each, 1600px wide, in Cloudinary's "kendsa"
    // folder, and those are what the page shows. Each description is made
    // from the certificate's own words, apart from Maina Erick's: Claude has
    // not seen that one, so its description gives only the name, from the
    // file name, and the year. Elleanor Ebagole's certificate is to follow.
    photos: [
      {
        id: "leadership-certificate-2023-24-brett-muriithi",
        alt: draft(
          "Certificate of appreciation for Brett Muriithi, Vice President, 2023/2024",
        ),
      },
      {
        id: "leadership-certificate-2023-24-brighton-onyango",
        alt: draft(
          "Certificate of appreciation for Brighton Onyango, Standing Committee on Nutrition Education, 2023/2024",
        ),
      },
      {
        id: "leadership-certificate-2023-24-johnmark-ogutu",
        alt: draft(
          "Certificate of appreciation for Johnmark Ogutu, Standing Committee on Professional Exchange, 2023/2024",
        ),
      },
      {
        id: "leadership-certificate-2024-25-amos-kamau",
        alt: draft(
          "Certificate of appreciation for Amos Kamau, Secretary General, 2024/2025",
        ),
      },
      {
        id: "leadership-certificate-2024-25-brenda-mukami",
        alt: draft(
          "Certificate of appreciation for Brenda Mukami, Public Relations and Media Committee, 2024/2025",
        ),
      },
      {
        id: "leadership-certificate-2024-25-fidelis-seteiyian",
        alt: draft(
          "Certificate of appreciation for Fidelis Seteiyian, Secretary for Public Relations and Media Affairs, 2024/2025",
        ),
      },
      {
        id: "leadership-certificate-2024-25-maina-erick",
        alt: draft("Certificate of appreciation for Maina Erick, 2024/2025"),
      },
    ],
  },
  {
    slug: "advocacy",
    title: "Evidence-Based Advocacy",
    summary: draft(
      "Taking the student voice to national and international forums.",
    ),
    description: draft(
      "KENDSA takes the voice of nutrition and dietetics students to national and international forums.",
    ),
    points: [
      "Represented the student voice at the 54th Session of the Codex Committee on Food Hygiene (March 2024) at Ole Sereni Hotel",
      "Showcased leadership at the Kenya Healthcare Students Summit (KHSS) at Strathmore University (2024), uniting with future doctors, nurses, and pharmacists",
    ],
  },
  {
    slug: "community-outreach",
    title: "Community Outreach",
    summary: draft("Nutrition education and advocacy beyond the campus."),
    description: draft(
      "KENDSA takes nutrition education and advocacy beyond the campus.",
    ),
    points: [
      "The Great Millet Quest (January 2024): A high-energy nutrition advocacy event at the University of Nairobi, championing indigenous grains for future food security",
      "Community engagement at Kawangware Market",
    ],
  },
  {
    slug: "committees",
    title: "Standing Committees",
    summary: draft(
      "Student committees that lead KENDSA's work in three areas of nutrition.",
    ),
    description: draft(
      "Standing committees of students lead KENDSA's work in three areas of nutrition:",
    ),
    // The committees are listed once, in about.ts.
    points: (about.committees ?? []).map((committee) => committee.name),
  },
  {
    slug: "partnerships",
    title: "Partnerships Across Borders",
    summary: draft(
      "Links with student and professional bodies in other countries.",
    ),
    description: draft(
      "KENDSA works with student and professional bodies in other countries:",
    ),
    // The partners are listed once, in about.ts. Only those with a line on
    // what the partnership covers are listed here: they are the partners
    // abroad that the client described. The others came as logos only, and
    // some of them are in Kenya.
    points: (about.partners ?? [])
      .filter((partner) => partner.text.trim())
      .map((partner) => `${partner.name}: ${partner.text}`),
  },
];
