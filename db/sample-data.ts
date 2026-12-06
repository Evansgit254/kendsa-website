// The data the site shows when no database is connected (spec section 8.5).
// It lets the site be built and reviewed before the database exists, and lets
// the build run in CI. It is never served on the launched site.
//
// The rows have the same shape as the database tables.
//
// Two kinds of row are here:
//   - the two conference notices from spec section 7.2, which are real
//   - sample rows, which are plainly samples and say nothing that could pass
//     as a statement by the association

import type {
  DownloadCategoryRow,
  DownloadRow,
  NoticeRow,
} from "@/lib/data/rows";

const conferenceThemeBody = `The wait is over! The theme is here!

The future of food, nutrition and dietetics is evolving—and we are ready to be part of the
conversation!

The 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027 is officially
unveiling its theme:

> Nutrition in Transition: Advancing Climate-Resilient Food Systems, Precision Therapeutics,
> Sustainable Financing, and Future-Ready Practice

From resilient food systems and personalized nutrition to metabolic therapeutics, nutrition
financing, food policy and the future of our profession, this year's conference brings together
six powerful subthemes shaping the next frontier of nutrition and dietetics.

- **Venue:** Kisii University
- **Conference:** 3 and 4 March 2027

## Sub-themes

1. Climate Resilient Food Systems and Sustainable Agri-Nutrition
2. Precision Nutrition, Nutrigenomics and Personalized Care
3. Metabolic Therapeutics, Pharmacology and Medical Nutrition Therapy
4. Nutrition Financing, Domestic Resource Mobilization and Health Economics
5. Food Environment Reform, Ultra Processed Foods and Regulatory Policy
6. Professional Readiness for Future Nutrition Practice

The conversations we start today. The innovations we champion tomorrow. The future we transform
together.

Save the date, spread the word, and get ready to research, innovate and transform!

## Contact

- Email: kendsaofficial@gmail.com
- Phone: 0733 973 038`;

const callForAbstractsBody = `Do you have research, innovative ideas, or evidence-based insights that can shape the future of
food and nutrition? This is your opportunity to share your work.

The 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027 invites students,
researchers, nutrition professionals and practitioners to submit abstracts under the theme:

> Nutrition in Transition: Advancing Climate-Resilient Food Systems, Precision Therapeutics,
> Sustainable Financing, and Future-Ready Practice

Explore our six sub-themes, showcase your research, exchange knowledge and contribute to
conversations shaping the future of nutrition and dietetics.

- **Venue:** Kisii University
- **Conference:** 3 and 4 March 2027

## Sub-themes

1. Climate Resilient Food Systems and Sustainable Agri-Nutrition
2. Precision Nutrition, Nutrigenomics and Personalized Care
3. Metabolic Therapeutics, Pharmacology and Medical Nutrition Therapy
4. Nutrition Financing, Domestic Resource Mobilization and Health Economics
5. Food Environment Reform, Ultra Processed Foods and Regulatory Policy
6. Professional Readiness for Future Nutrition Practice

## Important dates

- Abstract submission deadline: 30 January 2027
- Notification of acceptance: 20 February 2027
- Full paper submission: 27 February 2027

## Abstract submission fees

- Students: KES 200
- Professionals: KES 1,000

All abstract submissions must be accompanied by proof of payment (an M-Pesa or Equity Bank
confirmation message). Payment details are on the conference poster.

## Enquiries and submissions

- Email: kendsaofficial@gmail.com
- Phone: 0733 973 038
- Instagram: @KENDSA

Don't just attend the conversation. Contribute to it!

Research. Innovate. Transform.`;

const conferenceRegistrationBody = `These are the registration details for the 4th Annual KENDSA Scientific Food and Nutrition
Conference & Awards 2027. The theme of the conference is:

> Nutrition in Transition: Advancing Climate-Resilient Food Systems, Precision Therapeutics,
> Sustainable Financing, and Future-Ready Practice

- **Venue:** Kisii University
- **Conference:** 3 and 4 March 2027

## Registration fees

### Early bird, deadline 28 December 2026

- **Student:** KES 1,200 without accommodation, KES 1,800 with accommodation
- **Recent graduate:** KES 1,500 without accommodation, KES 2,500 with accommodation
- **Professional:** KES 2,500 without accommodation, KES 5,000 with accommodation

### Late bird, deadline 2 March 2027

- **Student:** KES 1,500 without accommodation, KES 2,100 with accommodation
- **Recent graduate:** KES 1,800 without accommodation, KES 2,800 with accommodation
- **Professional:** KES 3,000 without accommodation, KES 5,500 with accommodation

### Onsite

- **Student:** KES 1,800 without accommodation, KES 2,400 with accommodation
- **Recent graduate:** KES 2,100 without accommodation, KES 3,000 with accommodation
- **Professional:** KES 3,500 without accommodation, KES 6,000 with accommodation

## Payment

Payment is by M-Pesa. The payment details are on the registration poster.

## Enquiries

- Email: kendsaofficial@gmail.com
- Phone: +254 733 973 038
- Instagram: @KENDSA`;

const sampleBody = `This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.`;

const sampleTableBody = `This is sample text. It shows how a table looks in a notice and is not a statement by the association.

| Column one | Column two | Column three |
| - | - | - |
| Sample cell | Sample cell | Sample cell |
| Sample cell | Sample cell | Sample cell |

Replace this row with a real notice, or delete it.`;

type SampleNotice = Pick<NoticeRow, "slug" | "title" | "published_at"> &
  Partial<NoticeRow>;

function notice(id: number, row: SampleNotice): NoticeRow {
  return {
    id,
    category: "Notice",
    summary: null,
    body: sampleBody,
    attachment_url: null,
    attachment_label: null,
    is_published: true,
    ...row,
  };
}

export const sampleNotices: NoticeRow[] = [
  // The three real notices. The first two are dated a minute apart so that
  // the call for abstracts lists before the theme. The registration details
  // came later and list first. The posters are attached in the database.
  notice(1, {
    slug: "conference-theme-2027",
    title:
      "Theme announced for the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027",
    category: "Conference",
    summary:
      "The theme of the 2027 conference is Nutrition in Transition. The conference is at Kisii University on 3 and 4 March 2027.",
    body: conferenceThemeBody,
    published_at: "2026-12-01T08:59:00+03:00",
  }),
  notice(2, {
    slug: "call-for-abstracts-2027",
    title:
      "Call for abstracts: 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027",
    category: "Conference",
    summary:
      "Abstracts are invited for the conference at Kisii University on 3 and 4 March 2027. The submission deadline is 30 January 2027.",
    body: callForAbstractsBody,
    published_at: "2026-12-01T09:00:00+03:00",
  }),
  notice(16, {
    slug: "conference-registration-2027",
    title:
      "Registration details: 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027",
    category: "Conference",
    summary:
      "Registration fees for the conference at Kisii University on 3 and 4 March 2027. The early bird deadline is 28 December 2026.",
    body: conferenceRegistrationBody,
    published_at: "2026-12-05T09:00:00+03:00",
  }),

  // Samples. Enough of them to fill more than one page of the list.
  notice(3, {
    slug: "sample-office-closure-dates",
    title: "Sample notice: office closure dates",
    summary:
      "A sample notice with a summary. The summary shows in the list and in search results.",
    published_at: "2026-11-24T10:00:00+03:00",
  }),
  notice(4, {
    slug: "sample-notice-with-a-table",
    title: "Sample notice: a notice with a table",
    summary: "A sample notice that shows how a table looks.",
    body: sampleTableBody,
    published_at: "2026-11-17T10:00:00+03:00",
  }),
  notice(5, {
    slug: "sample-notice-without-a-summary",
    title: "Sample notice: a notice without a summary",
    published_at: "2026-11-10T10:00:00+03:00",
  }),
  notice(6, {
    slug: "sample-notice-with-a-long-title",
    title:
      "Sample notice: a notice with a long title, to show how a title that runs over several lines looks on a phone",
    category: "Event",
    summary: "A sample notice with a long title.",
    published_at: "2026-11-03T10:00:00+03:00",
  }),
  notice(7, {
    slug: "sample-notice-with-an-attachment",
    title: "Sample notice: a notice with an attachment",
    summary: "A sample notice that has a document to download.",
    attachment_url: "/downloads/sample-document.pdf",
    attachment_label: "Download the sample document (PDF)",
    published_at: "2026-10-27T10:00:00+03:00",
  }),
  notice(8, {
    slug: "sample-event-notice",
    title: "Sample notice: an event with a poster",
    category: "Event",
    summary:
      "A sample notice whose attachment is an image, shown under the text.",
    attachment_url: "/downloads/sample-poster.png",
    attachment_label: "Sample poster",
    published_at: "2026-10-20T10:00:00+03:00",
  }),
  notice(9, {
    slug: "sample-notice-nine",
    title: "Sample notice: number nine",
    summary: "A sample notice, here to fill the list.",
    published_at: "2026-10-13T10:00:00+03:00",
  }),
  notice(10, {
    slug: "sample-notice-ten",
    title: "Sample notice: number ten",
    summary: "A sample notice, here to fill the list.",
    published_at: "2026-10-06T10:00:00+03:00",
  }),
  notice(11, {
    slug: "sample-notice-eleven",
    title: "Sample notice: number eleven",
    summary: "A sample notice, here to fill the list.",
    published_at: "2026-09-29T10:00:00+03:00",
  }),
  notice(12, {
    slug: "sample-notice-twelve",
    title: "Sample notice: number twelve",
    summary: "A sample notice, here to fill the list.",
    published_at: "2026-09-22T10:00:00+03:00",
  }),
  notice(13, {
    slug: "sample-notice-thirteen",
    title: "Sample notice: number thirteen",
    summary: "A sample notice, here to fill the list.",
    published_at: "2026-09-15T10:00:00+03:00",
  }),

  // Two rows that must never show: one unpublished, one dated far ahead.
  notice(14, {
    slug: "sample-unpublished-notice",
    title: "Sample notice: not published",
    summary: "This sample row is not published, so the site never shows it.",
    is_published: false,
    published_at: "2026-11-20T10:00:00+03:00",
  }),
  notice(15, {
    slug: "sample-future-notice",
    title: "Sample notice: dated in the future",
    summary:
      "This sample row is dated far ahead, so the site does not show it.",
    published_at: "2099-01-01T10:00:00+03:00",
  }),
];

export const sampleDownloadCategories: DownloadCategoryRow[] = [
  { id: 1, name: "Sample forms", sort_order: 10 },
  { id: 2, name: "Sample guidelines", sort_order: 20 },
  { id: 3, name: "Sample reports", sort_order: 30 },
  { id: 4, name: "Sample templates", sort_order: 40 },
  { id: 5, name: "Sample policies", sort_order: 50 },
  // Holds only an unpublished document, so the page leaves it out.
  { id: 6, name: "Sample category with nothing published", sort_order: 60 },
];

const sampleFile = "/downloads/sample-document.pdf";

function download(
  id: number,
  category_id: number,
  title: string,
  rest: Partial<DownloadRow> = {},
): DownloadRow {
  return {
    id,
    category_id,
    title,
    file_url: sampleFile,
    file_type: "PDF",
    file_size_kb: 1,
    sort_order: id * 10,
    is_published: true,
    ...rest,
  };
}

export const sampleDownloads: DownloadRow[] = [
  download(1, 1, "Sample document: a form"),
  download(2, 1, "Sample document: another form"),
  download(3, 1, "Sample document: a form with no file size", {
    file_size_kb: null,
  }),
  download(4, 2, "Sample document: a guideline"),
  download(5, 2, "Sample document: a guideline with no file type", {
    file_type: null,
    file_size_kb: null,
  }),
  download(6, 3, "Sample document: a report"),
  download(7, 4, "Sample document: a template"),
  download(8, 4, "Sample document: another template"),
  download(9, 5, "Sample document: a policy"),
  download(10, 6, "Sample document: not published", { is_published: false }),
];
