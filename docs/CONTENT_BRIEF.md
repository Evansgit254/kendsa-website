# KENDSA content brief

Compiled on 3 December 2026 from everything the client has sent so far. It maps the client's own
material onto the site's content files, so the placeholders in `src/content/` can be replaced with
real text. `docs/PROJECT_SPEC.md` still decides how each section is built.

## How to use this file

- Text in quotation marks is the client's wording. Keep it as written unless a note says it was shortened.
- Lines marked **Draft** were put together from the client's facts but are not the client's words. They need the client's approval.
- Lines marked **Confirm** are open questions. Use a `[[TODO: ...]]` placeholder until Evans has the answer. Section 11 lists them all.
- Section 9 lists material that must not go on the site.
- Both presentations were written to be spoken at a conference, so some phrases are livelier than a public web page usually is. The client reads all of it at the design review.

## Sources

| Code | Source | Received |
| - | - | - |
| LOGO | The logo, as a PDF | 1 Dec 2026 |
| POST | Two conference posters and the announcement texts that went with them | 1 Dec 2026 |
| ALB | Five photo albums, each with a one-line description | 3 Dec 2026 |
| HIST | A message listing the themes and sub-themes of the first three conferences | 3 Dec 2026 |
| D26 | Presentation "KENDSA 2026 Conference Presentation", 23 slides | 3 Dec 2026 |
| P25 | Presentation "KENDSA Strategic Plans 2025", 31 slides. Its title slide is dated 7 March 2025 | 3 Dec 2026 |
| EV | Evans's own word, with photos he uploaded to Cloudinary | 6 and 9 Dec 2026 |
| PROF | Six leadership profiles: five documents and one text Evans pasted (section 4) | 6 and 9 Dec 2026 |
| CERT | Certificate of registration under the Societies Act, registration number SOCA-AKTYOWB, dated 7 November 2024 | 6 Dec 2026 |
| LETTER | KNDI's letter of no objection to the registration of KENDSA, to the Registrar of Societies, dated 10 July 2024. Not used on the site since 9 Dec 2026 (section 5) | 6 Dec 2026 |
| HISTDOC | A six-page text, "History of KENDSA". It has no author or date, and much of it is about one office holder. Evans sent it again on 9 Dec 2026. A short text drawn from it, "How It Began", is a draft on About Us (sections 4 and 5) | 6 and 9 Dec 2026 |
| REQ | The association's letter of 2 January 2024 to KNDI's chief executive, asking for approval of its inaugural conference. Three pages, signed by the President. It has no certificate or reference number | 9 Dec 2026 |
| FORM | The client's registration form for the 2027 conference, a Google Form at `https://forms.gle/ifSwWM25khuYdRo49`, sent by Evans with the words "link is ready!". It calls itself the registration portal, and takes registrations, requests for accommodation and payment details | 9 Dec 2026 |
| WA | Messages from George Omollo to Evans on WhatsApp, which Evans sent as screenshots: the photos of the 1st conference, the photos of the Food & Nutrition Symposium, and the Nutrition Academy Food and Nutrition Awards of 24 April 2026 with their photos; then, the same evening, his corrections: photos placed on the wrong event, sponsors shown as partners, and partners still without a logo (sections 4, 5 and 8) | 13 Dec 2026 |
| PLOGO | Partner logos that Evans sent in the chat with the words "Partners logos": eight PDFs and eleven pictures, for 18 organisations. Chalimbana University's came twice, on white and on black. Prepared for the site in `public/brand/partners/` (section 4, Partners) | 13 Dec 2026 |
| PLOGO2 | Five more logos that Evans sent in the chat with no words: Soy Afric's, which came as a PDF on its letterhead, and four for partners: Makerere University's MUHUNSA, the LMMU Nutrition Student Association of Levy Mwanawasa Medical University, the University of Karachi's crest, and ENDietS. With them later came ANSS's and CHAUFOSNA's again, the same as the site already shows. Prepared for the site in `public/brand/partners/` (section 4, Partners) | 14 Dec 2026 |
| BPROF | Brian Murithi's official KENDSA executive profile as Secretary General, a PDF of one page, and his portrait, a second PDF, which Evans also uploaded to Cloudinary (section 4, Leadership structure) | 14 Dec 2026 |
| LCERT | Certificates of appreciation for office holders of 2023/24 and 2024/25, from KENDSA and signed by George Omollo, Founder, and Dr. David Okeyo, CEO of KNDI. Evans sent seven in the chat, then uploaded seven PDFs to Cloudinary: six of the same, one for Maina Erick that Claude has not seen, and a second copy of one. Elleanor Ebagole's, sent in the chat, was not among the uploads (section 3) | 13 Dec 2026 |
| CIRC | KNDI's circular of 26 January 2024, reference KNDI/CEO/Circular/26/01/2024(1), to the vice chancellors and principals of universities and colleges. Part A asks each approved institution to have an association for its students of nutrition and dietetics; Part B introduces KENDSA and names its officials. Signed by Dr. David Omondi Okeyo, KNDI's chief executive, and stamped 25 January 2024. Attached is KNDI's protocol for overseeing KENDSA, procedure number 20 of its operating procedures, issued 10 January 2024. Four scanned pages. Evans sent it in the chat with the words "Add it" and a screenshot of George Omollo's message showing the timeline's entry for the launch (section 5) | 13 Dec 2026 |

A reference such as "D26 s3" means slide 3 of that presentation.

PROF, CERT, LETTER and HISTDOC are in `docs/client-private/`, which is not in the repository: the
repository is public, and these are not public documents. The three profiles of 9 Dec 2026 and REQ reached Claude in a
chat and not through the project folder, so Evans is to put the documents there himself.

## 1. Identity: `site.ts`

| Field | Value | Source |
| - | - | - |
| `name` | Kenya Nutrition and Dietetics Students Association | POST, D26 s1, P25 s1 |
| `shortName` | KENDSA | All |
| `tagline` | "Advancing Nutrition and Dietetics in Kenya and Beyond" | D26 s1, P25 s1 |
| `description` | "A professional, student-led national association, established in 2023 to represent nutrition and dietetics students in Kenya." | P25 s3, two lines joined into one sentence |
| `email` | kendsaofficial@gmail.com | POST, P25 s31 |
| `phones` | +254 733 973 038 | POST |
| `physicalAddress`, `postalAddress`, `mapUrl`, `mapImage` | No physical address and no map: Evans confirmed on 5 Dec 2026 that KENDSA has no physical office, as P25 s20 says ("no permanent office"). **Confirm** whether there is a postal address | |
| `socials` | **Confirm.** See below | |

### Social media

The sources give different handles, so no link is safe to publish yet.

| Platform | D26 s1 (2026) | P25 s31 (2025) | POST (Nov 2026) |
| - | - | - | - |
| Instagram | @kendsa_official | kendsaofficial | @KENDSA |
| TikTok | @kendsa_official | kendsa1 | |
| X | @_KENDSA | @_KENDSA | |
| LinkedIn | A page named "Kenya Nutrition and Dietetics Students Association (KENDSA)" | kendsa | |

Leave `site.socials` empty until Evans has the link to each profile from the client. This replaces
the Instagram link recorded earlier in spec section 7.1.

### KENDSA and KNDI

The client's material says the two are linked:

- "under the mentorship of KNDI" (D26 s3)
- "Official inauguration of KENDSA under the KNDI umbrella" (D26 s9)
- "KNDI support and recognition" (P25 s21)
- KNDI's letter of 10 July 2024 to the Registrar of Societies, which says KNDI "has no objection for registration of this student body" (LETTER)

The site may state this relationship in the client's words, as in the hero and About Us text below.
Everything else in spec section 2 still holds. The site carries KENDSA's own name and branding on
every page, uses none of KNDI's wording, and offers none of KNDI's services.

## 2. Home page: `home.ts`

| Field | Content | Source |
| - | - | - |
| `hero.headline` | "The Pulse of Kenya’s Future Nutritionists" | D26 s2 |
| `hero.intro` | "Launched in September 2023, we connect aspiring nutritionists and dieticians across 80+ campuses in Kenya under the mentorship of KNDI." | D26 s3, shortened |
| `hero.primary` | "About KENDSA", to `/about` | **Draft** label |
| `hero.secondary` | "Call for abstracts", to `/news/call-for-abstracts-2027` | **Draft** label |
| `band.lineOne`, `band.lineTwo` | "Advancing Nutrition and Dietetics" and "in Kenya and Beyond" | The tagline, split in two |
| `callout` | Registration for the 2027 conference, with a button to the client's registration form, as in spec section 7.2. **Draft** wording. Until 9 Dec 2026 it was the call for abstracts | FORM, POST |
| `servicesHeading` | "What does KENDSA do?" | **Draft** |
| `trust.heading` | "Why KENDSA exists" | D26 s4 title, adapted |
| `trust.cards` | The three cards below. Each links to `/about#why` | D26 s4 |
| `noticesHeading` | "Latest notices" | Generic label |
| `featured.heading` | "More from KENDSA" | **Draft** |
| `featured.items` | The three items below | |
| `values.heading` | "Our North Star" | D26 s5 |
| `values.caption` | "To be the epicentre of excellence, setting the global standard for nutrition and dietetics innovation." | D26 s5, the vision |
| `values.cards` | The four mission points below | D26 s5 |
| `values.link` | "About KENDSA", to `/about` | **Draft** label |
| `cta.heading` | "Join Us!" | P25 s31 |
| `cta.text` | "Be part of KENDSA and shape the future of Nutrition & Dietetics." | P25 s31 |
| `cta.buttonLabel` | "Email us" | Generic label |

Trust cards:

1. "Unify the Tribe": "Breaking silos between Universities, KMTCs, and TVETs."
2. "Ignite Ambition": "Turning "just students" into industry-ready innovators."
3. "Amplify the Voice": "Making sure the next generation of health leaders is heard now, not later."

Featured items:

1. Label "Conference". Title "4th Annual KENDSA Scientific Food and Nutrition Conference & Awards". Subtitle "Kisii University, 3 and 4 March 2027". Link to `/news/call-for-abstracts-2027`
2. Label "Webinars". Title "Webinars and Professional Development". Text: 22 webinars conducted in 2024, on maternal and child health, lifestyle diseases, public health, research and nutrition education. Link to `/services#webinars`. **Draft**, from P25 s9
3. Label "Partnerships". Title "Partnerships Across Borders". Text: collaborations with eight student and professional bodies outside Kenya. Link to `/services#partnerships`. **Draft**, from D26 s14 and s15

Values cards, from the mission, "To empower, equip, and elevate nutrition students through":

1. "Cutting-edge research engagement"
2. "Professional and leadership development"
3. "Evidence-based advocacy"
4. "Strategic national and global partnerships"

## 3. What KENDSA does: `services.ts`

KENDSA is an association, not a service provider, so "Services" is the wrong word for the menu.
**Confirm** the label "What We Do" with the client. The route stays `/services`.

Eight entries, in this order. Each summary is a **Draft**. The facts under it are the client's.

| # | Slug | Title | Summary |
| - | - | - | - |
| 1 | `annual-conference` | Annual Scientific Conference | A national scientific conference for nutrition and dietetics students, held every March since 2024 |
| 2 | `webinars` | Webinars and Professional Development | Online sessions with experts in nutrition and dietetics. 22 were held in 2024 |
| 3 | `research` | Research Engagement | Helping students take part in research, from writing abstracts to presenting at the conference |
| 4 | `leadership` | Leadership Development | Recognising and developing student leaders at national and chapter level |
| 5 | `advocacy` | Evidence-Based Advocacy | Taking the student voice to national and international forums |
| 6 | `community-outreach` | Community Outreach | Nutrition education and advocacy beyond the campus |
| 7 | `committees` | Standing Committees | Student committees that lead KENDSA's work in three areas of nutrition |
| 8 | `partnerships` | Partnerships Across Borders | Links with student and professional bodies in other countries |

Facts for each entry:

1. **Annual Scientific Conference.** The four conferences in section 6. Link to the call for abstracts notice.
2. **Webinars and Professional Development.**
   - "Total webinars conducted: 22" in 2024 (P25 s9)
   - Themes: "Maternal & Child Health, Lifestyle Diseases, Public Health, Research, and Nutrition Education" (P25 s9)
   - Topics in 2024: "Ketogenic Diets in Neurological Disorders", "Nutrition in Mental Health", "Addressing Micronutrient Deficiencies", "Nutrition in Bariatric Surgery", "Use of Case Studies in Management, Training and Practice", "Drug – Nutrient Interaction" (P25 s8)
   - "Inspiring the Next Generation", a week-long interactive session, 2 to 10 July 2024 (P25 s9, s11)
   - A LinkedIn Live session, "Closing the Gap: Breastfeeding Support for All", which "Attracted 120+ Live Viewers" (D26 s12)
3. **Research Engagement.** An abstract-writing session in December 2024 (P25 s6). Students present at the annual conference.
4. **Leadership Development.** "Officially issued Certificates of Leadership to all 57 KENDSA National & Chapter Leaders" (D26 s11). Under it, pictures of seven certificates of appreciation (LCERT), as `photos`, each opening full size: Brett Muriithi, Vice President, 2023/24; Brighton Onyango and Johnmark Ogutu, standing committees, 2023/24; Amos Kamau, Secretary General, 2024/25; Brenda Mukami, Public Relations and Media Committee, 2024/25; Fidelis Seteiyian, Secretary for Public Relations and Media Affairs, 2024/25; and Maina Erick, 2024/25. The pictures were made in Cloudinary from Evans's PDFs, 1600px wide, in its `kendsa` folder. Maina Erick's description gives only the name, from the file name, and the year, because Claude has not seen that certificate. Elleanor Ebagole's certificate is to be added when Evans uploads it. **Confirm** with the client that the people named agree to their certificates being shown, and that it is content to show the two signatures on them, which anyone could copy from the site. P25 s29 planned a mentorship programme for early 2025. **Confirm** whether it has started before mentioning it.
5. **Evidence-Based Advocacy.**
   - "Represented the student voice at the 54th Session of the Codex Committee on Food Hygiene (March 2024) at Ole Sereni Hotel" (D26 s10)
   - "Showcased leadership at the Kenya Healthcare Students Summit (KHSS) at Strathmore University (2024), uniting with future doctors, nurses, and pharmacists" (D26 s10)
6. **Community Outreach.**
   - "The Great Millet Quest (January 2024)": "A high-energy nutrition advocacy event at the University of Nairobi, championing indigenous grains for future food security" (D26 s10)
   - Community engagement at Kawangware Market (P25 s5)
7. **Standing Committees.** The three committees in section 4.
8. **Partnerships Across Borders.** The eight partners in section 4.

## 4. About Us: `about.ts`

**Introduction** (D26 s3):

> "The Kenya Nutrition and Dietetics Students Association isn’t just an organisation; it’s a movement. Launched in September 2023, we are the official national heartbeat of the next generation of nutrition and dietetics experts in Kenya. Born from the need to unite, inspire, and elevate, we connect aspiring nutritionists and dieticians across 80+ campuses in Kenya under the mentorship of KNDI."

**Why It Exists**, with the id `why` (D26 s4): "We didn't just want a club; we wanted a catalyst to:" followed by the three trust cards from section 2.

**How It Began**, with the id `story` (HISTDOC, checked against PROF, CERT and D26): four short paragraphs on how the association began, after Why It Exists. A **Draft**, in Claude's wording and not the document's, added on 9 Dec 2026 for the client to approve. Section 5 says what it uses, what it leaves out and what the client is to confirm.

**Vision** (D26 s5): "To be the epicentre of excellence, setting the global standard for nutrition and dietetics innovation."

**Mission** (D26 s5): "To empower, equip, and elevate nutrition students through:" followed by the four points in section 2.

**History**, with the id `history`: the timeline in section 5.

**Leadership structure** (D26 s6). The client gave roles and what each does, not names. **Confirm** whether to name the current office holders and show their photos. Evans supplied the biographies of three of them on 6 Dec 2026 and of two more on 9 Dec 2026, which is taken as their agreement to be named:

- President: George Omollo (Otieno Omollo), "Founder & President". His profile is the document `George_Omollo_KENDSA_Leadership_Profile`, which says it was "prepared for the Leadership Board section of the KENDSA website". It is used word for word, without its letterhead and its closing line. His portrait is `GEORGE_OMOLLO_Passport_24_1` in Cloudinary. The profile names Dr. David Okeyo of KNDI and Prof. Ruth K. Oniang'o, lists three awards, and says KENDSA was registered with the Registrar of Societies: all in the client's own words. Until 9 Dec 2026 the two names were only inside the profile; the draft "How It Began" now gives them too (section 5)
- Secretary, Public Relations and Media Affairs: Elaine Kagai. Her biography is the document `Elaine_Kagai_KENDSA_Leadership_Bio_Final`, used word for word, with its headings in sentence case. Evans uploaded a portrait the same day, with the one word "secretary": `file_000000002e40820b8b6e04601eaac09e` in Cloudinary, a cut-out with no background. It is taken to be hers
- Treasurer: Stephen Arnold Kiplagat. A biography in the first person, pasted by Evans with a portrait (`WhatsApp_Image_2026-12-06_at_13.56.35` in Cloudinary). Evans gave the name afterwards, the same day. Its heading line, "Co-Founder, Treasurer, Board Director & Elections Chair – KENDSA", is the line under the name, without "– KENDSA". That first part stops in the middle of its last sentence, and the end of the sentence is a placeholder on the page. Evans pasted a second part later the same day, under the headings "What Do I Value About KENDSA?", "Why Should Every Nutrition Student Join KENDSA?" and "My Vision for KENDSA". It is used word for word, with two repairs to how it was typed: "kendsa" in small letters once, and two points of a list that had run together. It names "President Omollo", in the Treasurer's own words
- Organizing Secretary: Joan Wawira Muchiri. Her profile is the document `Joan_Organizing_sec-3`, in the first person, which Evans supplied on 9 Dec 2026 with a portrait. It is used word for word, with its headings in sentence case and three changes. Its first line, "Organizing Secretary | Kenya Nutritionists and Dietitians Student Association (KENDSA)", is left out: the card gives the role and the page is KENDSA's own. Its second line, "Third-Year Student | Chuka University", is the line under her name, with a comma for the bar. The document spells KENDSA out as "Kenya Nutritionists and Dietitians Student Association", which is not the association's name (section 1), so her opening sentence has the confirmed name in its place: **Confirm** with Evans that this is right. Her six achievements were a paragraph each and are a list, as the Treasurer's are. She names "the 2026 KNDI Conference" and "the upcoming KENDSA National Conference" of 2027, in her own words. Evans uploaded her portrait the same day, one of two he uploaded without saying whose each was: `IMG-20261209-WA0001` in Cloudinary, matched to the photo he sent with her profile by its shape and its colours as Cloudinary reports them. **Confirm** with Evans that it is hers
- Vice President: Ivy Njeri Njoroge. Her biography is the document `Ivys_Bio`, a PDF whose own title is "Ivy Njeri Njoroge - Professional Bio", which Evans supplied on 9 Dec 2026 with a portrait. It is in the third person and is used word for word under its own heading, "Full professional bio", with the phrases she set in bold. The block at the head of the document is left out, as the President's letterhead was: her name, the lines "Nutrition Educator & Dietitian" and "Nutritionist · Advocate · VP, KENDSA", her photo, and her own email address, phone number, city and Instagram handle. Her contact details are personal: they are not on the site and are not written in this repository. The card has no line under her name, because the two lines in the head give professional titles. **Confirm** three points with the client before launch. First, the biography calls her "a Nutritionist and Dietitian" and also says she is pursuing her degree, and its head calls her a dietitian: KNDI registers nutritionists and dieticians, so the client is to say whether those words stand. Second, it says that "under her leadership KENDSA won the JND Nairobi Award for Resource and Student Mobilization from KNDI in 2026", and the President's profile lists what seems to be the same award as his own, as an "Emerging Leader": each is left in the person's own words. Third, it names her own brand, a business she co-founded and the company where she is an intern, which the client may not want on the association's site. Her portrait is `IMG-20261209-WA0003` in Cloudinary, which Evans uploaded the same day: 413 by 531, the size of the photo he sent with the biography, and with its colours. That is small for a portrait shown up to 320px wide on sharp screens, so a larger copy would be better
- Personal Secretary to the President: Njoroge Hilda. This post is not one of the six roles the client gave (D26 s6). It comes from her own biography, the document `Njoroge_Hilda_-_Professional_Biography`, which Evans supplied on 9 Dec 2026 with a portrait, so the leadership structure on the page has a seventh card, after the six. **Confirm** with the client that the post belongs there, and where it goes in the order. The client gave no line on what the role does, so the line on the card is a **Draft** made from the biography. The biography is in the third person and is used word for word, without the line "Dec 6, 2026 · @Dr.Hilda" under its title. Its subtitle, "Personal Secretary to the President, KENDSA", is the role's title, without ", KENDSA". Its last line, in italics in the document, is set as a quotation, as Elaine Kagai's is. It names TUKNDSA, the association of nutrition and dietetics students at the Technical University of Kenya, in her own words. Her name is in the order her document gives it. Her portrait is `IMG-20261209-WA0002` in Cloudinary, matched to the photo Evans sent with the biography by its shape and its colours as Cloudinary reports them. **Confirm** with Evans that it is hers

| Role | What it does |
| - | - |
| President | "Provides strategic leadership, represents KENDSA, oversees implementation of plans, and ensures all committees align with the association’s mission." |
| Vice President | "Supports the President by coordinating committees, overseeing program progress, and strengthening internal leadership." |
| Secretary General | "Oversees official documentation, records, and compliance to ensure smooth and accountable operations." |
| Treasurer | "Manages financial planning, records, and reporting to ensure transparency and accountability." |
| Organizing Secretary | "Coordinates event planning and logistics to ensure smooth and effective program implementation." |
| Secretary – Public Relations & Media Affairs | "Leads public relations and communications to enhance visibility, engagement, and KENDSA’s public image." |
| Personal Secretary to the President | Not in the presentation. **Draft**, from the holder's biography: "Links the President’s office with the wider membership: manages correspondence, coordinates schedules and meetings, keeps accurate records, and sees that decisions are communicated clearly and followed through." |

**Standing committees** (D26 s7). P25 s9 and s10 also mention Research and Public Health as committee themes. **Confirm** the current list.

- **Lifestyle Diseases & HIV**
  - "Promote nutrition-focused prevention and advocacy for NCDs and HIV during health commemorations."
  - "Increase awareness of how lifestyle and diet influence disease risk."
  - "Empower students and communities with knowledge on preventive nutrition."
  - "Enhance student participation in health advocacy activities."
- **Nutrition Education**
  - "Strengthen nutrition literacy and address emerging nutrition challenges for professional and community advocacy."
  - "Hosted nutrition webinars reaching over 100 participants locally and internationally."
  - "Promoted informed dialogue on national nutrition issues."
- **Maternal, Infant & Child Nutrition**
  - "Promote optimal nutrition across the lifecycle, especially during pregnancy and early childhood."
  - "Strengthened awareness of the importance of the first 1,000 days of life."
  - "Promoted interdisciplinary dialogue and visibility of student-led maternal and child health advocacy."

**Partners**, with the id `partners` (D26 s14 and s15, P25 s14 to s16). **Confirm** that each is still current.

| Partner | What the partnership covers |
| - | - |
| Makerere University (MUHUNSA) | "Research partnerships & public health campaigns" |
| Chalimbana University (CHAUFOSNA) | "Student exchange programs & joint publications" |
| University of Ibadan (ANSS) | "Policy dialogue & cultural exchange initiatives" |
| Levy Mwanawasa Medical University, Zambia | "Technical webinars & leadership exchange programs" |
| University of Karachi, Department of Human Nutrition, Pakistan | "Academic collaboration & cross-continental knowledge sharing" |
| Hawassa University (HU-NAFSSA) | "Nutrition research engagement & student scientific exchange" |
| European Network of Dietetic Students (ENDietS) | "Global mentorship, professional networking & international exposure" |
| Institute of Food Technologists Student Association (IFTSA) | Africa Community Session |

**Partner logos** (PLOGO). Three are for partners in the table above: `chaufosna.jpg`, `anss.jpg` and `hunafssa.jpg`. Four more came on 14 Dec 2026 (PLOGO2), in a table of their own below. IFTSA's logo came from Evans on 14 Dec 2026, as a Google Images screenshot of the IFT Student Association's logo: **Confirm** with the client that it is the right one (question 21). The other 15 logos are for organisations not in the table. They were first added as partners, named as their logos name them, with no line on what the partnership covers, since the client gave none. On 13 Dec 2026 George Omollo said, through Evans, that sponsors and partners had been combined. Nine of the 15 are now **Sponsors**, with the id `sponsors`, a part of its own after the partners: the companies and institutes among the logos. The poster of 7 February 2025 in his screenshot names KNDI and Tims Nutrition Consultancy among its sponsors. The other six, student and nutrition associations, stay partners. Evans confirmed the split on 14 Dec 2026, KNDI, ATRI and NRDC included. Partners and sponsors with a logo come first in their parts on About Us. Partnerships Across Borders on What We Do lists only the partners with a line, so it still lists the eight above. Each logo's artwork is as supplied: only the backdrop around it changed, and it was trimmed (spec section 9.2).

| Sponsor, as named on the page | Logo file and notes |
| - | - |
| Brookside | `brookside.png`, on its own blue block |
| Shalina Healthcare Kenya Limited | `shalina.png`. The name Evans gave on 14 Dec 2026, with the capitals of a company's name. The colour key in the client's file is left out |
| Kenya Nutritionists and Dieticians Institute (KNDI) | `kndi.png`. Named as the rest of the site names KNDI. The logo writes "&" |
| Ageng'a Training & Research Institute (ATRI) | `atri.png`. The logo also carries the coat of arms of Kenya with "Republic of Kenya", "Plc" after the name, and "A Subsidiary of Kenya Nutritionists & Dieticians Institute (KNDI)". The name on the page leaves out "Plc" |
| Tims Nutrition Consultancy | `tims-nutrition-consultancy.png` |
| Surgipharm | `surgipharm.png`. The client's file is only 300px wide, so it looks a little soft on sharp screens |
| Oncotrition Healthcare | `oncotrition.png` |
| Your Diet Boy | `your-diet-boy.png`, on its own black block. The file was called "Dietboy"; the logo reads "Your Diet Boy" |
| Nutrition for Refugee & Displaced Communities (NRDC) | `nrdc.png` |
| Soy Afric | `soyafric.jpg`, from 14 Dec 2026: the logo picture inside a PDF on Soy Afric's letterhead, trimmed to its mark. The letterhead and its contact details are left out. Listed as a sponsor because it is a company: **Confirm** |

| Partner, as named on the page | Logo file and notes |
| - | - |
| Nutrition and Dietetics Students' Society of Uganda (NADSSU) | `nadssu.jpg`. The black around the round badge became white |
| Zimbabwe Nutrition Association (ZimNA) | `zimna.jpg`. The black corners left by a round crop became white |
| Kamuzu University of Health Sciences (NADSA-KUHeS) | `nadsa-kuhes.jpg`. The logo names the body: Nutrition and Dietetics Student Association |
| University of Zimbabwe (UZNDSA) | `uzndsa.jpg`. The logo names the body: Nutrition and Dietetics Students Association |
| Rwanda Nutritionist Students Association (RNSA) | `rnsa.jpg` |
| Tanzania Clinical Nutrition and Dietetics Students Association (TACNUDISA) | `tacnudisa.jpg` |

| Partner, with its logo from 14 Dec 2026 | Logo file and notes |
| - | - |
| Makerere University (MUHUNSA) | `muhunsa.jpg`. The black around the mark became white |
| Levy Mwanawasa Medical University, Zambia | `lmmu.jpg`, the LMMU Nutrition Student Association's, kept on its own grey block with the association's full name above the mark |
| University of Karachi, Department of Human Nutrition, Pakistan | `university-of-karachi.jpg`, the university's crest. The Instagram handle and the watermark under it are left out. The client's file is only 224px wide, so it looks soft on sharp screens |
| European Network of Dietetic Students (ENDietS) | `endiets.jpg`. A line from a screenshot above the mark is cut off |

- Not used: the second copy of Chalimbana University's logo, on black
- **Confirm** with the client: each name as written; a line on what each partnership or sponsorship covers, where it wants one; that each organisation is happy for its logo to be shown; and larger files of Surgipharm's logo and the University of Karachi's. A line for a partner in Kenya would also list it under Partnerships Across Borders, so that list would need changing first

**Where KENDSA is going** (D26 s22, "Vision 2026 & Beyond"). **Confirm** that the client wants these published, since they include targets.

- "Radical Outreach: KENDSA aims to double its community nutrition outreach by expanding engagement beyond campuses into major markets and health centers across Kenya."
- "Professional Power-Ups: Increase professional capacity by expanding workshops and webinars by 50% while equipping students with specialized certifications before graduation."
- "Global Connectivity: strengthen global partnerships by connecting Kenyan nutrition students with international bodies to amplify their voices."
- "The Leadership Factory: Strengthen leadership development by upgrading mentorship programs and providing elite governance training to shape future health sector executives."

## 5. History timeline: `about.ts`, `events`

| Date | Event | Detail | Source |
| - | - | - | - |
| September 2023 | KENDSA launched | "Official inauguration of KENDSA under the KNDI umbrella". With KNDI's circular of 26 January 2024, a picture of each of its four pages (section 5, below) | D26 s3, s9, CIRC, WA |
| January 2024 | The Great Millet Quest | A nutrition advocacy event at the University of Nairobi | D26 s10 |
| 8 March 2024 | 1st (Inaugural) Annual KENDSA Scientific Conference | University of Nairobi, Upper Kabete Campus. "Over 1,086 participants (886 in-person, 200 virtual)". Photo album | ALB, HIST, D26 s9 |
| March 2024 | 54th Session of the Codex Committee on Food Hygiene | KENDSA "represented the student voice". Ole Sereni Hotel. One photo | D26 s10, EV |
| 2024 | Kenya Healthcare Students Summit | Strathmore University | D26 s10 |
| 2 to 10 July 2024 | "Inspiring the Next Generation" | A week-long interactive session of webinars | P25 s9, s11 |
| 7 November 2024 | Registered under the Societies Act | Certificate of registration from the Registrar of Societies. Registration number SOCA-AKTYOWB. **Draft** wording | CERT |
| 7 December 2024 | 1st Annual KENDSA Gala Dinner | Maxland Hotel, Juja. Two photos | D26 s11, P25 s6, EV |
| 7 February 2025 | Nutrition and Dietetics Academy (NDA) 1st Annual Awards Gala | Sponsored by KENDSA. The album message calls it "Food and Nutrition Awards" and gives the venue as CHAK hotel, Nairobi, which is on the site from 14 Dec 2026. Eight photos: the poster first, then seven (section 8) | ALB, D26 s11, P25 s6, WA |
| 7 and 8 March 2025 | 2nd Annual KENDSA Scientific Conference & General Meeting | Egerton University. Photo album. Four photos from George Omollo (section 8) | ALB, HIST, WA |
| 21 November 2025 | Food & Nutrition Symposium | Panafric Hotel, Nairobi. Photo album. Three photos from George Omollo (section 8) | ALB, WA |
| 6 and 7 March 2026 | 3rd Annual KENDSA Scientific Food and Nutrition Conference & General Meeting | Kenyatta University. Photo album | ALB, HIST |
| 24 April 2026 | Nutrition Academy Food and Nutrition Awards | No venue given. Three photos (section 8). George Omollo pointed to a place before the 3rd conference, but Evans confirmed the date on 14 Dec 2026, so the entry is after it, in date order | WA |
| 2026 | 6th International Nutrition and Dietetics Scientific Conference (KNDI) | Kisii University. KNDI's conference, not KENDSA's. Four photos. The year is from the President's profile, which also says he received an award at it. The exact dates are not given | EV |
| 3 and 4 March 2027 | 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards | Kisii University. Upcoming | POST |

Left out until confirmed:

- P25 s4 lists a "2nd Annual Scientific Conference at Kenyatta University Medical Research Club (KUMREC) (June 2024)" and KNDI's "4th International Nutrition & Dietetics Scientific Conference (August 2024)" among achievements. It is not clear what part KENDSA played in either
- The LinkedIn Live session in D26 s12 has no date in the text
- **Answered on 13 Dec 2026, by the client:** the album dated 7 February 2025 shows the NDA Awards Gala that KENDSA sponsored. The client sent the gala's poster and seven photos for its entry, so the venue the album message gives, CHAK hotel, Nairobi, is on the site

What the documents of 6 Dec 2026 add, and what is held back:

- CERT registers the society as the "Association of Nutrition and Dietetics Students Association of Kenya". The site's name is the one the client uses everywhere else, so the timeline gives the registration and its number and not the registered name. **Confirm** whether the registered name should appear. It explains the name on the payment accounts (question 15). On 9 Dec 2026 Evans sent the certificate again and said to include only certificate numbers: the timeline's entry gives the registration number, and the certificate is not offered as a file
- LETTER says KNDI is aware of KENDSA, has a protocol for it, and has no objection to its registration. Until 9 Dec 2026 that last fact was an entry in the timeline, dated 10 July 2024. On that day Evans said that only certificate numbers go on the site from official documents, and agreed that the entry, which has none, be taken out. Nothing in the letter is on the site now, and the letter itself is not published: it is KNDI's
- CIRC is on the timeline's entry for the launch, where George Omollo pointed, as a picture of each page that opens full size (spec version 1.16). Evans asked for it on 13 Dec 2026 in so many words, so the whole document goes on the site, past his instruction of 9 Dec 2026 that only certificate numbers do. Its title on the page and the pages' descriptions are **Draft** wording. The entry keeps its date, September 2023; the title gives the circular's own, 26 January 2024. The pages come from Cloudinary, made from the PDF Evans uploaded there on 14 Dec 2026 (section 8)
- CIRC shows Dr. Okeyo's signature, KNDI's stamp and KNDI's letterhead with its logo. **Answered on 14 Dec 2026, by Evans:** they can be shown, since it is an official document
- CIRC names four officials in January 2024: George Omollo, President, and Stephen Kiplangat, both of Kenyatta University; Brett Muriithi, Vice President, and Sharon Jepkorir, Secretary General, both of Kabarak University. Sharon Jepkorir is named nowhere else on the site. The site's Treasurer is "Stephen Arnold Kiplagat", from Evans. **Answered on 14 Dec 2026, by Evans:** "Kiplagat" is right, so the site keeps it and only the circular has "Kiplangat"
- CIRC is the circular that "How It Began" mentions, from the President's profile: KNDI's chief executive asking accredited institutions to form associations, or chapters. Its protocol gives the registration number SOCA-AKTYOWB, though it was issued ten months before CERT's date. Nothing from either is added to the site's own text
- REQ is the association's own request to KNDI for approval of the inaugural conference. It has no certificate number, so by the same instruction nothing from it is on the site. It bears on one open question, the theme of the 1st conference (section 6)
- HISTDOC is not used word for word. It reads as a summary put together from other sources, it follows one office holder more than the association, and it names Brian Muriithi, whose profile, BPROF, came on 14 Dec 2026 and spells his name "Murithi". It also names two office holders in other forms than their own profiles of 9 Dec 2026 give: "Ivy Njoroge Njeri", as Vice President for 2025/2026, and "Joane Muchiri". Where it can be checked it agrees with CERT (the registration number) and with the profiles (the founding story). Where it differs from the client's other material it is not followed:
  - The Treasurer is "Arnold Stephen Kiplagat (also referred to as Arnold Stephen or Stephen Arnold)". Evans gave "Stephen Arnold Kiplagat", which the site shows
  - "Headquartered in Nairobi, Kenyatta University". Evans said on 5 Dec 2026 that there is no physical office
  - A third theme for the 1st conference and a different one for the 2nd (section 6)
  - A second motto: "Nutrition Excellence: From the classroom to plate", which also closes the President's profile. The site's tagline is from both presentations (section 1)
- Evans sent HISTDOC again on 9 Dec 2026, in the chat, with no word on what it is for. Claude offered a short text for About Us drawn from it, without the parts that differ, for the client to approve, in the message that asked whether to merge the change above, and Evans answered "Ok". The text is the section "How It Began" (section 4): a **Draft**, in Claude's wording, that joins `main` only on Evans's word. What it says, and where else the client's material says it:
  - The idea came to George Omollo in his second year at Kenyatta University; the three gaps he saw, in national representation, mentorship from practising professionals and networking across institutions; and that he shared the vision with classmates, reached out to the leaders of nutrition student associations at other universities and brought together the first leadership team (the President's profile)
  - The association was founded in 2023 (the President's profile, and `site.description`)
  - Early support from Dr. David Okeyo, CEO of KNDI, who issued a circular encouraging accredited institutions to form local chapters, and mentorship from Prof. Ruth K. Oniang'o and other professionals (the President's profile. REQ is addressed to Dr. Okeyo as CEO)
  - The formal public launch at the Inaugural Scientific Conference on 8 March 2024, at the University of Nairobi's Upper Kabete Campus, with 886 people in person and 200 online (the President's profile for the launch; the timeline, from D26, for the date, the place and the figures)
  - Growth through annual scientific conferences, webinars, membership drives, local chapter activities and partnerships, local and international. Only HISTDOC says it in these words, and the rest of the site bears it out
  - Registered with the Registrar of Societies, registration number SOCA-AKTYOWB (CERT). The text says only that the association is registered, and gives no date: HISTDOC tells of the registration before the launch, and CERT is dated eight months after it
  - An emphasis on bridging classroom learning and professional practice (the President's profile)
- What the text leaves out of HISTDOC, besides the four differences above:
  - Its opening description of the association as "non-governmental, non-political, non-religious, and non-profit". That says what kind of body it is in law, and none of the client's other material says so
  - "approximately 75 KNDI-accredited institutions", for those the circular went to. The introduction says "80+ campuses"
  - Its passages on one office holder, which are much of the document, and with them the word "co-founder". The text names the founder only, as the President's card does, although another card says "Co-Founder" in its holder's own words
  - The other people it names in passing: the Vice President, the Organizing Secretary and the Secretary for Public Relations and Media Affairs, and Brian Muriithi, whose profile, BPROF, came on 14 Dec 2026 and spells his name "Murithi"
  - Who gave the keynote addresses at the 1st conference and which kinds of institution its participants came from, which no other source gives; the media appearances; and the 2nd and 3rd conferences, which the timeline has
- **Confirm** with the client before the draft marker comes off: the wording as a whole; that Dr. David Okeyo and Prof. Ruth K. Oniang'o are named in the association's own voice, and how each is styled; whether a co-founder is to be named; and which date "launched" belongs to. The introduction and the timeline's first entry say KENDSA was launched in September 2023, and the text, like the President's profile, puts the "formal public launch" at the conference of 8 March 2024

## 6. Conferences: themes and sub-themes

From HIST unless noted. The numbering in that message is broken in places, so the lists below show
every line it gave, in order.

**1st, 2024.** Theme: "Transforming Nutrition Education and Practice for Sustainable Health and Well-Being"

- Biotechnology and food safety
- Integrating nutrition into primary care practices
- Opportunities for nutrition professionals in diverse settings
- Nutrition interventions for equitable health outcomes
- Sustainable agriculture practices

**2nd, 2025.** Theme: "Nutrition and Technology: A Digital Revolution in Dietary Health"

- Enhancing agricultural productivity through precision farming and data analytics
- Agri-nutrition and food security
- The use of technology in nutrition education
- Digital health tools for nutrition intervention

**3rd, 2026.** Theme: "The Triple Burden of Malnutrition: Addressing Undernutrition, Overnutrition/Obesity and Micronutrient Deficiencies for Holistic Health"

- Epidemiology of the triple burden in LMICs and Kenya
- Integrated approaches to wasting, stunting and obesity
- Intergenerational effects and long-term health outcomes
- Policy, governance and accountability for unified action

**4th, 2027.** Theme and sub-themes are in spec section 7.2.

HISTDOC gives the 1st conference's theme as "Nutrition and Food Systems for Sustainable Health", and
says the 2nd was "under the theme of Technology Integration in Food and Nutrition Security". Neither
matches the list above. On 14 Dec 2026 Evans sent the same theme and five sub-themes again, as the
client's message for the 1st conference, so they are now on the services page as sent (the numbering
in his message stops at four, so the five lines are shown as a plain list). The other documents still
differ (question 10): **Confirm** that this is the theme the client wants shown. The 2nd keeps the
theme from HIST.

REQ, which the association wrote two months before the 1st conference, gives the same theme as
HISTDOC, "Nutrition and Food Systems for Sustainable Health", with five sub-themes that are not
copied here. With D26 s9 below, three of the client's sources now point to that theme and one, HIST,
to another. It is still the client's to confirm. The placeholder came out on 14 Dec 2026, when Evans sent the HIST theme again.

**Confirm:**

- The message ends with a stray line, "Artificial intelligence and personalized nutrition", after the 2026 list. It reads like a sub-theme of the 2025 conference
- D26 s9 says the first conference discussed "Nutrition & Food Systems", which differs from the theme above
- D26 s9 gives the 2025 theme in a shorter form, "Nutrition and Technology: A Digital Revolution."

## 7. Figures

All are as stated in early 2026 or earlier. **Confirm** current figures before launch.

| Figure | Source |
| - | - |
| "80+ campuses" | D26 s3 |
| "83 chapters" | D26 s18, s23 |
| 57 national and chapter leaders given Certificates of Leadership | D26 s11, P25 s6 |
| 22 webinars in 2024 | P25 s9 |
| "Over 1,086 participants (886 in-person, 200 virtual)" at the first conference | D26 s9 |
| "120+ Live Viewers" for the LinkedIn Live session | D26 s12 |

D26 s13 shows two awards under "National Recognition": "1st Place", "Nutrition & Media Excellence"
and "2nd Place", "Nutrition Advocacy Excellence". It does not say who gave them or when. **Confirm**
both before they go on the site.

## 8. Photos

- The client shared an album for each of five events (section 5). Evans has the links
- Evans chooses photos for the hero, image band, values section, About Us page and timeline, uploads them to Cloudinary and supplies the public IDs
- Prefer the newest photos for the home page
- On 6 Dec 2026 Evans uploaded four photos of the 3rd conference and four of the 2nd. Each set is on its event's entry in the timeline
- On the same day Evans asked for the conference poster on the home page's first "What does KENDSA do?" card. It is the theme poster of the 2027 conference, `conference-theme-poster` in Cloudinary, the one attached to the conference notice. It is the `image` of the first entry in `services.ts`, shown whole. Its description is a draft made from the poster's own words
- On the same day he uploaded one photo of the 1st conference, `IMG_3304`. It is 848px wide, so a larger copy would look sharper. Its file number and its stage match the photos he gave for the 2nd conference: Evans to confirm which conference it shows
- On 13 Dec 2026 Evans passed on the client's correction, from George Omollo: the four photos on the 2nd conference's entry are of the 1st conference. They moved to the 1st conference's entry, in the same order, which answers the point above: `IMG_3304` is of the 1st conference too. It is left out, because an entry shows four photos at most and it is the smallest file. The 2nd conference's entry has no photos until the client's own arrive. George Omollo's message about them was cut off in the screenshot Evans sent
- George Omollo then sent Evans photos of the 2nd conference, and Evans uploaded two of them: `IMG_0395` and `IMG_0396`, both 4080 by 3060. The same evening George Omollo called them the wrong photos, and they came off. They carry no camera date, and their sizes match two files in his message dated November 2026
- Evans then uploaded four more from that message: `IMG_0393`, `IMG_0394`, `IMG_0397` and `IMG_0398`, all 4608 by 2592 from one phone. Their camera data dates them 7 and 8 March 2025, the conference's days, and two match the file names in his message. They are the 2nd conference's photos, in that order. Claude has not seen them, so their descriptions give the day and only what Cloudinary finds in them
- The same day Evans uploaded three photos of the Nutrition Academy Food and Nutrition Awards of 24 April 2026, which George Omollo had sent him: `7a28e5d7-1e9e-42f0-aa67-62e76cde5752`, `b06d6e4d-8b3c-402c-8fe5-aec76b07e2ed` and `a887b57e-f338-454b-ada4-eed114e1128a`. They are on the awards' new entry in the timeline. Claude saw only the first, in Evans's screenshot, and matched it by the faces and colours Cloudinary finds in it. The other two have plain descriptions, made from the faces Cloudinary finds, until someone describes them from the photos
- The same day Evans uploaded the three photos George Omollo sent him for the Food & Nutrition Symposium of 21 November 2025: `36e59a36-3ab7-4ab4-8e31-c3f5ba314276`, `72a49a3a-5df0-447c-8735-e808ff793fd1` and `334944a1-f3b6-4a08-9624-9e9502e27b9a`. They are on the symposium's entry in the timeline, in his order. Claude saw them in Evans's screenshot of the message, and each was matched by the faces and colours Cloudinary finds in it
- Evans then uploaded eight more photos of the symposium. They follow George Omollo's three, so the entry has 11: four laid out together and seven under "More photos". Claude has not seen them, so their descriptions say only what Cloudinary finds in them, how many faces or none. One, `97d83fb4-31ec-453d-9a2f-1cd01bf0742b`, has no faces and is mostly green and gold, so it may be a poster: it is last. **Check** these eight, and describe them from the photos
- On 13 Dec 2026 George Omollo said, through Evans, that the seven under "More photos" on the symposium were not rightly placed. Claude first took them for the Nutrition Academy Food and Nutrition Awards, which he named in the same message. On 14 Dec 2026 Evans showed what he meant: asked about the NDA gala of 7 February 2025, he had sent the seven ("Ndizo hizi", these are the ones) and the poster ("Begin from here"). All eight that Evans uploaded as more photos of the symposium are on the gala's entry: the poster, `97d83fb4-31ec-453d-9a2f-1cd01bf0742b`, first, then `b5778ef7-8eb0-4639-9158-41838a25a0ca`, `525cf4fc-75f0-4817-ac39-2c342197477a`, `9d129dc1-bc72-4582-bee0-e5a1e68251bf`, `10a7376d-2448-4aad-8adc-09995edc5e6a`, `ea1435ca-0e35-40a1-85e8-524197091621`, `1bc6c634-feb0-4f00-97b8-9d1f8fe3da3a` and `09ffb474-cb3b-4f27-aff1-d50f0e2311e9`. Claude saw all but the last in the client's screenshots, and their descriptions come from them. The order after the poster is Claude's. The symposium keeps George Omollo's three. The awards of 2026 keep the three Evans uploaded for them, in the order the client sent them in, with descriptions from the client's messages: one is a trophy, the Nutrition Media Excellence Award, engraved with George Omollo's name
- The same evening Evans sent KNDI's circular of 26 January 2024 (CIRC) as a PDF in the chat, which cannot upload to Cloudinary. On 14 Dec 2026 Evans uploaded it there himself, as `KENDSA_Cercular_26_01_2024`, the same file to the byte. Claude made a picture of each page from it, 1600px wide, in the folder `kendsa`, with the IDs the timeline names: `kndi-circular-2024-01-26-page-1` to `kndi-circular-2024-01-26-page-4`
- On the same day he uploaded four photos of KNDI's 6th International Nutrition and Dietetics Scientific Conference at Kisii University. They are on a new entry in the timeline. KNDI's banners and the photo frame of its journal are in the pictures, as part of the scene
- On 9 Dec 2026 Evans uploaded two photos as "2024 gala dinner pictures" and said more may come: `IMG-20261209-WA0004` and `IMG-20261209-WA0005`. They are on the entry for the 1st Annual KENDSA Gala Dinner of 7 December 2024, the only gala dinner of that year in the timeline. The second is on its side, so the entry uses an upright copy that Claude made in Cloudinary, `IMG-20261209-WA0005-upright`; Evans's upload is unchanged. Both are screenshots, the first with a black bar at its top and the second blurred and heavily filtered, so the originals would look better. Each was matched to the photo Evans sent in the chat by its shape and its colours as Cloudinary reports them. An event shows up to four photos
- On the same day he uploaded one photo of the 54th Session of the Codex Committee on Food Hygiene, `IMG-20261209-WA0006`: a large group in front of the session's backdrop. It is on that entry in the timeline. It is a screenshot, 719 by 477, so it is enlarged on the page and a larger copy would look sharper. It looks like the session's own group photo and not one KENDSA took: **Confirm** with the client that it may be published, and whose photo it is to credit
- Before any photo is used, Evans confirms with the client that it may be published and whether the photographer is credited
- Photos inside the two presentations are too small to reuse. Ask for the originals if one is wanted

## 9. Not for the site

Leave these out unless the client asks for them in writing:

- The SWOT analyses (D26 s16, P25 s19 to s22), which set out weaknesses, challenges and threats
- Plans for funding and a membership fee (D26 s20, P25 s27)
- Internal targets and the 2025 timeline (P25 s23 to s26, s29)
- The certificate on P25 s7, which names a student
- The call to action on D26 s23, which was written for an audience of regulators and professionals
- The names of webinar speakers and other individuals (P25 s10 to s13), until the client confirms they may be named
- Bank and M-Pesa details, as `CLAUDE.md` already says

## 10. Scope: the member portal

Both presentations list "Develop a user-friendly website and member portal." D26 s18 goes further:
"Moving from 83 chapters to a fully digitised National Member Portal."

This project is the website. A member portal needs sign-in and member records, which spec
section 3.2 excludes. Do not build any part of it. Evans is to tell the client that the portal is a
separate piece of work with its own quotation.

## 11. Questions for the client

1. The link to each social media profile (section 1)
2. Whether there is an office address to show. **Answered on 5 Dec 2026, by Evans: there is no physical office.** The Contact Us page shows email, phone and social media only. Still open: whether there is a postal address
3. Whether KNDI knows that the students' site follows the layout of its own site
4. The label "What We Do" in place of "Services"
5. Whether to name the current office holders and show their photos. **Answered in part on 6 and 9 Dec 2026, by Evans supplying six biographies** (section 4). Still open: the end of one sentence in the Treasurer's biography, that the portrait uploaded as "secretary" is Elaine Kagai's, Evans's word that each of the three portraits of 9 Dec 2026 is on the right card and his word on the association's name in the Organizing Secretary's opening sentence, whether the post of Personal Secretary to the President belongs in the leadership structure, where it goes in the order and the client's own line on what it does, the three points to confirm in the Vice President's biography (section 4), and the one office holder left, the Secretary General
6. The current list of standing committees
7. Whether each partner is still current
8. Whether the mentorship programme has started
9. Whether the "Vision 2026 & Beyond" aims should be published
10. The theme of the first conference, and where "Artificial intelligence and personalized nutrition" belongs (section 6)
11. Who gave the two awards, and when (section 7)
12. Whether the 7 February 2025 album is the NDA Awards Gala. **Answered on 13 Dec 2026, by the client: it is** (section 5)
13. Current figures for chapters, leaders and webinars
14. Permission to publish the photos, and any photographer credit. **Answered on 5 Dec 2026, by Evans: the client permits the photos to be published.** Still open: whether a photographer is to be credited
15. Still open from before: the name on the payment accounts, the colours, and whether to go live before 15 January 2027
16. The exact dates of KNDI's 6th International Nutrition and Dietetics Scientific Conference at Kisii University, and what part KENDSA took in it (section 5). The timeline gives the year, 2026, from the President's profile. The photos' file names are dated 11 and 14 November 2026
17. From the documents of 6 Dec 2026 (section 5): whether the registered name should appear on the site; whether the certificate of registration and KNDI's letter should be offered on the Downloads page, **answered on 9 Dec 2026, by Evans: only certificate numbers go on the site**, so neither is offered and the timeline's entry for the letter is taken out; which order the Treasurer's names go in; which motto is current; and the theme of the 1st conference, now given in three ways by five sources (section 6)
18. From the draft "How It Began" on About Us (section 5): its wording; whether Dr. David Okeyo and Prof. Ruth K. Oniang'o are to be named in it, and how each is styled; whether a co-founder is to be named; and whether "launched" belongs to September 2023 or to the conference of 8 March 2024
19. From the partner logos (section 4, Partners): each name as written; a line on what each partnership covers, where the client wants one; that each organisation is happy for its logo to be shown; and larger files of Surgipharm's logo and the University of Karachi's
20. From the certificates on What We Do (section 3, Leadership Development): that the people named agree to their certificates being shown; that the two signatures may be shown; Maina Erick's name and role as they should read; and Elleanor Ebagole's certificate, which Evans is to upload
21. From George Omollo's corrections of 13 Dec 2026 (sections 4 and 8): logos for the five partners without one, as files from the client, since logos are never taken from other sites. Four came on 14 Dec 2026, and IFTSA's the same evening. Where the poster of 7 February 2025 goes was answered on 13 Dec 2026: it is the NDA gala's. Which organisations are sponsors was answered on 14 Dec 2026, by Evans: the nine on the site, KNDI, ATRI and NRDC among them. The date of the Nutrition Academy Food and Nutrition Awards was answered the same day: 24 April 2026, so the entry is after the 3rd conference, in date order
22. From KNDI's circular of 26 January 2024 (section 5): that the client is content for Dr. David Okeyo's signature, KNDI's stamp and the four officials it names to be on the site. **Answered on 14 Dec 2026, by Evans:** yes, since it is an official document. The spelling of the Treasurer's name was answered on 14 Dec 2026, by Evans: "Kiplagat"

## 12. Changes to the spec

This material needs these changes to `docs/PROJECT_SPEC.md`:

| Spec section | Change |
| - | - |
| 5.3 | The menu label for `/services` is "What We Do", pending the client's answer |
| 6.1 | The values section, number 8 on the home page, takes up to four cards |
| 6.2 | About Us gains four blocks: the history timeline, the leadership structure as roles, the standing committees and the partners. Each is hidden when empty |
| 6.6 | "Visit us" and the map are hidden when there is no address. The page then shows email, phone and social media |
| 7 | `about.ts` gains `events`, `roles`, `committees` and `partners`. `leadership` becomes optional detail on a role: a holder's name and photo |
| 6.2 and 7 | From 13 Dec 2026, About Us has a part for sponsors, `about.sponsors`, after the partners (spec version 1.15) |
| 6.2, 7 and 10.2 | From 13 Dec 2026, a timeline entry can carry a document, shown as a picture of each page (spec version 1.16) |
| 7.1 | `site.socials` is empty until the profile links are confirmed. The tagline and description come from this brief. Point to this brief for everything else |

| Stanbic Bank, RUFORUM, TAGDev 2.0, CESAAM (Egerton University), Ministry of Health | `stanbic.jpg`, `ruforum.jpg`, `tagdev.jpg`, `cesaam.jpg`, `ministry-of-health.jpg`, from 14 Dec 2026: George Omollo sent each logo marked "Sponsor". Backdrops made white and trimmed. The Ministry of Health logo carries Kenya's coat of arms: **Confirm** with George that KENDSA may show it. Farmer's Choice: no logo yet |

| KENDSA officials 2024/2025 | `about.officials`, from `KENDSA_OFFICIALS_2024-2025.xlsx` sent on 14 Dec 2026: 34 people, with name, position and institution only. Personal emails and phone numbers in the sheet are not used. Positions are as the client wrote them, with capitals and spelling tidied. The sheet names Amos Kamau as Secretary General for 2024/2025, and the site now names Brian Murithi in that role: **Confirm** the period each list covers |

| Leadership by year, 2023/2024 to 2026/2027 | `about.leadershipHistory`, as Evans sent it on 14 Dec 2026. **Confirm** the spellings, which differ elsewhere on the site: Bret Mureithi (certificate: Brett Muriithi), Brian Muriithi (biography: Brian Murithi), Fidelis Siteiyan (spreadsheet: Fidelis Seteiyian), Hilda Njoroge (biography: Njoroge Hilda). **Confirm** that two people, Fidelis Siteiyan and Francis Lantei, were Secretary General in 2025/2026, and that the 2026/2027 line-up repeats Elaine Kagai as Public Relations Officer, as sent. "TUK" is read as the Technical University of Kenya, as in Hilda's biography |

| 3rd conference photos (Kenyatta University) | Seven more from George Omollo, 14 Dec 2026, uploaded by Evans. **Ask** George what each photo shows, so the draft descriptions can say more. The photo of the speaker at the lectern is the one to name, if he agrees |
| University and college logos | From 14 Dec 2026, as Google Images screenshots that Evans sent for George Omollo. On About Us under Partners, names and logos only: University of Nairobi, Egerton University, Kenyatta University, Chuka University, Kenya Medical Training College, Karatina University, Mount Kenya University, Kenya Methodist University, Technical University of Kenya, Machakos University, The Nairobi National Polytechnic. **Ask** for clean files, with no Google Lens button over them, for Kisii University, Maseno University, JKUAT, Masinde Muliro University, Kabete National Polytechnic, Bumbe National Polytechnic and Kabarak University; and for the Nutrition and Dietetics Academy's logo, which has not come. **Confirm** that the Nairobi, Kabete and Bumbe polytechnics are meant to be shown, as they were not on the list. The logos are small and some are soft |
| 6th International Nutrition and Dietetics Scientific Conference, ten more photos | Uploaded by Evans on 14 Dec 2026 at George Omollo's request. Cloudinary IDs `109fd407…` to `e237655d…`, on the timeline entry after its first four. Their descriptions are only numbered drafts: **Ask** for a line on each, or for the order the client wants them in |

| Seven more university and college logos | Used as Evans sent them on 14 Dec 2026, with the Google Lens button removed. Kisii shows its crest only, and Maseno's motto has lost its first letter. **Ask** for clean files for Kisii, Maseno, Masinde Muliro and Bumbe to replace these. The Nutrition and Dietetics Academy's logo has not come |

| Webinar speaker certificates | Eight, from George Omollo, 15 Dec 2026: Jeniffer Munanie, Charity Wanyonyi, Brighton Onyango, Valarie Sang, Lilian Mumina, Josephine Mbuthi, Dr. Neetu Yadav, Traceyann Njeri. Under Webinars and Professional Development. **Confirm** that the client is happy for speakers' certificates to be shown publicly. The descriptions are drafts made from the certificates' own words |

| Standing committees and their National Officers | 15 Dec 2026. **Ask** George what the Public Health committee does (its points are a placeholder), and for the National Officers of Lifestyle Diseases and HIV, Nutrition Education and Public Health, with photo and biography. Tara Wangui Njoroge (Maternal, Infant and Child Nutrition) is added, from her own Word biography and PDF photo. The officials sheet of 2024/2025 also lists a Research committee: **Ask** whether it should show here too |

| National Officers of three committees | From George Omollo, 15 Dec 2026. Lavyne Nambuye Wasike (Lifestyle Diseases and HIV): **Ask** for her photo. Nicole Stacy Ojiambo (Nutrition Education): **Confirm** the order of her names, as her photo file reads "Stacy Nicole". Daniel Mutua Muthui (Public Health): his text called KENDSA the "Kenya Nutritionists and Dietitians Students Association"; it is given as KENDSA's own name. **Ask** what the Public Health committee does: his text describes his own work, not the committee's points |

| Public Health roles and postal address | From George Omollo, 16 Dec 2026. The ten roles of the Standing Committee on Public Health replace the placeholder, as he wrote them. The postal address, "P.O Box 43844-00100, Nairobi, Kenya - Kenyatta University", replaces the placeholder in the footer and on Contact Us, as he wrote it. **Confirm** that the post office box is KENDSA's own and that the line may name Kenyatta University |
