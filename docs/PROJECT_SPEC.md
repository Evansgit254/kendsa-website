# Project specification

| | |
| - | - |
| Project | Website for the Kenya Nutrition and Dietetics Students Association (KENDSA), with a layout modelled on kndi.institute |
| Spec version | 1.24, 30 December 2026. A page can have its own title for search engines, the home page's title is the short name then the full name, and the conference notice carries `Event` data (sections 7, 11.1 and 11.2). Version 1.23, 19 December 2026. The home page also carries `WebSite` structured data (section 11.2). Version 1.22, 17 December 2026. A standing committee on About Us can list up to 10 points, not 8, so that Public Health can show its ten roles (sections 6.2 and 7). Version 1.21, 16 December 2026. The home page's callout carries a countdown to the 4th Annual conference, 3 and 4 March 2027 (sections 6.1 and 7.2); no content shape changed. Version 1.20, 16 December 2026. A standing committee on About Us can name its National Officer, with a portrait and a biography that opens in place, under its points; a Public Health committee was added (sections 6.2 and 7). Version 1.19, 14 December 2026. An event in the History timeline can carry up to 16 photos, not 12, so that the 6th International Conference can show all of the client's (sections 6.2, 7 and 10.4). Version 1.18, 14 December 2026. About Us ends with "Leadership by year": a card for each year from 2023/2024 with its main office holders (`#past-leadership`; sections 6.2 and 7). Version 1.17, 14 December 2026. About Us ends with the officials of 2024/2025, from the client's spreadsheet: a card each with the name, position and institution, and no contact details (sections 6.2 and 7). Version 1.16, 13 December 2026. An event in the History timeline can carry a document, such as a letter: what it is, then a picture of each page, whole on a page-shaped white panel in both themes, each opening full size in a new tab (sections 6.2, 7 and 10.2). Version 1.15 put the sponsors apart from the partners on About Us, in a part of their own after them (`#sponsors`), laid out the same way but on the tinted surface with white cards, as the client asked that day (sections 6.2 and 7). Version 1.14 let an event in the History timeline carry up to 12 photos: the first four are laid out together as before, and any more are under a button, "More photos" (sections 6.2, 7 and 10.4). Version 1.13 let an entry on What We Do carry pictures, such as certificates, shown under it, each opening full size; an entry with three or more takes the full width (sections 6.3 and 7). Version 1.12 let a partner on About Us carry a logo, shown whole on a white panel in both themes, and the partners with a logo come first. What We Do lists only the partners with a line on what the partnership covers (sections 6.2, 6.3, 7, 9.2 and 10.2). Version 1.11 had the home page's callout announce registration for the 2027 conference and open the client's own registration form (section 7.2). Version 1.10 let an office holder have a line under the name and a biography, which About Us opens in place (sections 6.2 and 7). Version 1.9 let a service carry a poster or photo, which the home page shows whole on its large first card (sections 6.1, 7 and 9.1). Version 1.8 added the client's third conference notice, the registration details (section 7.2). Version 1.7 let an event in the history timeline take up to four photos, shown in a photo grid (sections 6.2, 7 and 10.4). Version 1.6 added the shared parts for pages and lists with nothing to show, for failures and for loading (sections 6.8, 10.4, 12.5 and 15.2). Version 1.5 gave the site a new look, on Evans's instruction: a floating header, deep green opening sections, a second typeface for headings and rounder shapes (sections 5.2 to 5.5, 6 and 10). About Us gains its history, leadership structure, committees and partners (section 6.2). The pages and their wording are otherwise unchanged. Version 1.4 added the changes that the content brief of 3 December 2026 asks for (`docs/CONTENT_BRIEF.md`, section 12) |
| Scope source | Signed proposal, version 1.1, 30 November 2026 |
| Developer | Evans |

This file says what to build. `docs/BUILD_PLAN.md` gives the order of work. `CLAUDE.md` holds the
rules that apply to every task. If this file and the code disagree, fix one of them in the same commit.

## 1. Summary

The client is the Kenya Nutrition and Dietetics Students Association (KENDSA). It wants a website with
the structure and features of kndi.institute, the site of the Kenya Nutritionists and Dieticians
Institute (KNDI), under its own name, branding and content.

KENDSA and KNDI are different organisations whose names look alike. In these documents KENDSA is
always the client and KNDI is always the owner of the reference site.

The site has six pages, a header with site search and a dark mode switch, news and notices that the
client can update without a developer, and a page of documents to download. It is built with
Next.js, hosted on Vercel, and uses a Neon Postgres database and Cloudinary for images.

Client milestones:

| Date | Milestone |
| - | - |
| Mon 30 Nov 2026 | Project start |
| Fri 11 Dec 2026 | Design approved: Home and Services, on phone and desktop |
| Thu 24 Dec 2026 | Staging site ready for the client's review |
| 25 Dec 2026 to 3 Jan 2027 | Holiday break |
| Fri 8 Jan 2027 | Testing complete and client approval |
| Fri 15 Jan 2027 | Website goes live |
| Mon 15 Mar 2027 | Free support ends; handover |

## 2. Using the reference site

kndi.institute is a reference for layout and features. KENDSA is a different organisation, and a
visitor must never be able to mistake one site for the other.

**Carry over:** page structure, the order and layout of sections, navigation behaviour, and the
features listed in section 3.1.

**Do not carry over:**

- The reference organisation's name, logo, photos, documents, domain or metadata
- Its wording, including headings, taglines and button labels
- Its list of services, its statistics, or anything it says about itself, such as legal status, mandate or powers
- Its colours as a brand identity. The site uses KENDSA's own colours, taken from its logo (section 10.2)
- Its HTML, CSS or JavaScript. All code is written fresh

Everything the site says about the client comes from content Evans supplies, held in `src/content/`
and the database. Section 7.1 lists what has arrived so far, and `docs/CONTENT_BRIEF.md` maps the
client's material onto the content files. Where content has not arrived, use a `[[TODO: ...]]`
placeholder that says what is needed. Do not fill gaps with invented facts.

Sections 5 and 6 describe the reference layout from a review on 30 November and 1 December 2026.
That review read the pages as text, so structure and order are reliable but spacing, colours, fonts
and exact column layouts are not. Lines marked *check screenshots* need confirming against the
images in `docs/reference/`.

## 3. Scope

### 3.1 Included

Pages:

| # | Page | Main content |
| - | - | - |
| 1 | Home | Hero with calls to action, image band, highlight callout, services grid, trust cards, latest notices, featured links, values section, contact call to action |
| 2 | About Us | Who the client is, history, mandate, vision and mission |
| 3 | Services | The client's services, each with a short description and a link |
| 4 | News & Notices | A listing page and a page for each notice, managed from the database |
| 5 | Downloads | Documents and forms for visitors to download |
| 6 | Contact Us | Phone, email and postal address. A physical address and a map show only if the client has an office, and it has none |

Features:

- Responsive design for phones, tablets and computers
- Header with contact bar, logo, search and dropdown menu
- Footer with quick links, contact details and social media links
- Dark mode switch
- Site search across pages, notices and downloads
- News and notices stored in the database
- Optimised images, delivered through Cloudinary
- Search engine basics: titles, descriptions, share previews and sitemap
- Google Search Console and Google Analytics set-up
- HTTPS
- Vercel hosting, Neon database and domain connection
- Handover: account access, a training session and a short written guide

### 3.2 Not included

- ~~Admin dashboard or any sign-in~~ Added on 1 December 2026 at Evans's request: see section 15. Public sign-up, roles and file upload are still not included
- Online services portal: registration, licence renewal, practitioner or business look-ups
- Payments of any kind, including M-Pesa
- Contact, enquiry or application forms
- Email newsletter sign-up
- Inner pages beyond the six, such as governance, departments or programme pages
- Comments, user accounts, a rich-text editor, or more than one language

Each of these is an optional extra in the proposal and is quoted separately. If Evans asks for one,
update this spec before building it.

### 3.3 Limits agreed with the client

- Up to six pages. Search results, the not-found page and the style guide do not count
- Up to two rounds of design revisions
- One round of fixes after testing
- Support until 15 March 2027 covers things that do not work as agreed, and small text and image edits

## 4. Site map and routes

| Route | Page | Content comes from |
| - | - | - |
| `/` | Home | `src/content/` and the three latest notices |
| `/about` | About Us | `src/content/about.ts` |
| `/services` | Services | `src/content/services.ts` |
| `/news` and `/news/page/[page]` | News & Notices listing | Database |
| `/news/[slug]` | A single notice | Database |
| `/downloads` | Downloads | Database |
| `/contact` | Contact Us | `src/content/site.ts` |
| `/search?q=` | Search results | Content files and database |
| `/styleguide` | Style guide for design review. Not linked from the site | Design tokens |
| `/sitemap.xml`, `/robots.txt` | Generated | Routes and database |

Rules:

- Lowercase, hyphenated URLs with no trailing slash
- `/news/page/1` redirects to `/news`. The slug `page` is reserved and cannot be used for a notice
- Any other address shows the not-found page (section 6.8)

## 5. Site shell

The shell is everything shared between pages.

### 5.1 Order of elements

Skip link, top bar, main header, quick-links row, then the page, then the footer. Inner pages start
with breadcrumbs and a page header.

### 5.2 Top bar

*Reference:* two phone links, one email link and a dark mode switch.

- Up to two phone numbers and one email address from `site`, as `tel:` and `mailto:` links with icons
- Theme switch at the far end (section 5.7). From 1024px the association's full name, `site.name`, sits beside it
- Below 640px, show the phone and email as icons with accessible names, and keep the switch
- The bar is the darker brand green, `--color-brand-deep`, in both themes

### 5.3 Main header and navigation

*Reference:* logo at the left linking to the home page; a search field with a button; six primary
navigation items, four of which open a submenu when clicked. Navigation labels are in capitals. The
site kept the parts and, from version 1.5, not the look.

- The header is one rounded bar that floats over the top of the page and stays in view while the page scrolls. Only the bar takes clicks: the space around it lets them through to the page
- At the top of a page the bar sits on a block of the brand green, which carries on into the page's own green opening: the hero on Home, the page header elsewhere. The block starts behind the bar, and both take their height from `--header-height` in `globals.css`
- `scroll-padding-top` on the page is the header's height and a little more, so a heading reached by a link, or a control reached with the Tab key, is never under the bar
- The logo from `public/brand/` (section 9.2), 48px high from 1024px and 40px below that, with "KENDSA" set as text beside it in the heading typeface. The full name is in the top bar. Logo and text link to the home page
- Search form: a `GET` form to `/search` with one field named `q`. It works without JavaScript. The field shows in the bar from 1280px. From 1024px to 1279px, where it does not fit beside the navigation, the bar has a round link to the search page instead
- Navigation from `buildNavigation()` in `src/content/navigation.ts`. Default items: Home, About Us (menu), What We Do (menu), News & Notices, Downloads
- The menu label for `/services` is "What We Do", pending the client's answer (content brief, section 3). KENDSA is an association and not a service provider, so "Services" is the wrong word. The label is the page's title, `pages.services.title`, so the page header, the quick links and the footer change with it. The route stays `/services`
- Default submenus: About Us holds Who We Are (`/about`), History (`/about#history`, while `about.events` has entries) and Contact Us (`/contact`). What We Do holds one link per entry in `services` (`/services#slug`) and a link to the whole page, labelled "Overview"
- A submenu opens from a button with `aria-expanded` and `aria-controls`. It closes on Escape, on a click outside, and when focus leaves it. Only one is open at a time
- The current page's link carries `aria-current="page"`, and the item of the section in view has a tinted background
- Navigation labels are in sentence case at 15px, weight 600. They were in capitals until version 1.5
- Below 1024px the bar holds the logo and a menu button. The panel that opens hangs under the bar as a rounded card. It holds the search form, the navigation with submenus as accordions, and the quick links. It closes on Escape and after a link is followed

### 5.4 Quick-links row

*Reference:* a slim row of four shortcut links under the header. *Check screenshots* for whether
it shows at every width.

- Up to four links from `quickLinks`. Defaults: What We Do (`/services`), News & Notices, Downloads, Contact Us
- Scrolls sideways on narrow screens instead of wrapping
- It sits on the brand green block under the floating header, in `--color-on-brand`

### 5.5 Breadcrumbs and page header

*Reference:* inner pages open with a breadcrumb trail and the page title.

- Breadcrumbs in a `nav` labelled "Breadcrumb". The last item is plain text with `aria-current="page"`
- One H1 per page, with an optional one-line introduction under it
- The page header is on the brand green, `--color-brand`, with the title in `--color-on-brand` and the breadcrumbs and introduction in `--color-on-brand-muted`
- A single notice uses the narrow form of the page header: it lines up with the notice's narrow, centred column and sets the title at the H2 size
- The last entry of the trail is cut short with an ellipsis when it is long, as a notice's title is. The H1 under it gives the title in full

### 5.6 Footer

*Reference:* a brand block with logo, tagline, a short description, one button and three links
marked with arrows; a list of eight links; a list of three links; and a contact block. Below
them, a bar with the copyright line and a back-to-top link. *Check screenshots* for the column
arrangement.

Four columns at 1024px and above, two at 640px, one below:

1. Brand: logo, `site.tagline`, `site.description`, the `footer.cta` button, up to three `footer.featuredLinks` with arrow icons, and social media icons when `site.socials` has entries
2. First link list: a heading and up to eight links
3. Second link list: a heading and up to three links
4. Get in touch: physical address, phone numbers, email and postal address

The bottom bar shows the copyright symbol, the current year and `site.name`, and a "Back to top"
link. Hide any block whose content is empty. External links open in a new tab and say so to
screen readers.

### 5.7 Dark mode

- A switch in the top bar that names the mode it will change to
- The first visit follows the device setting. A choice made with the switch is remembered on that device
- The right theme is applied before the page paints, with no flash of the other one
- Every token in section 10.2 has a dark value. Photos and the logo are the same in both themes

## 6. Pages

### 6.1 Home

Nine sections in this order. Each takes its wording from `src/content/home.ts` unless stated.

| # | Section | Reference pattern | Build |
| - | - | - | - |
| 1 | Hero | Large headline, short introduction and two buttons to internal pages. It appears to be a split layout with a photo. *Check screenshots* | H1 in the display size, introduction of up to 40 words, a filled and a quiet button, all on the brand green. Photo beside the text from 1024px, under it below that, with rounded corners and a soft shape behind it. Load this photo with priority |
| 2 | Image band | Full-width photo carrying a two-line tagline, the first line in italics and the second in bold | Photo with a dark overlay so the text passes contrast. About 21:9 on desktop and 4:3 on phones. Both lines of the tagline are in the heading typeface at the H1 size |
| 3 | Highlight callout | One heading, a line of text and one button, which opens one of the organisation's online services | A strip in the accent green with `--color-on-accent` text and a dark button. The link may be internal or external. Under the text, a countdown in days, hours, minutes and seconds to the start of the conference (3 March 2027, 00:00 Nairobi time, from `conferenceStart` in `src/content/home.ts`): dark tiles that stay readable at 360px, drawn after the page loads, hidden from screen readers except for one sentence. From the start to the end of 4 March it says the conference is on; after that it is gone. Hidden with the callout when `home.callout` is `null` |
| 4 | Services grid | A heading phrased as a question, then eight cards in four columns and two rows. Each card has a number from 01 to 08, a title and one line of text, and the whole card is a link. No icons or photos | Cards from the first eight entries in `services`. Each links to `/services#slug` and carries its number in a small tile. Four columns from 1024px, two from 640px, one below. With five or more services the first is a large card on the brand green, two columns wide and, from 1024px, two rows deep, and the last card widens to finish its row. With fewer, a plain grid. The large card shows its service's `image`, if it has one, as Stitch drew it: the whole poster, with nothing cut off, beside the words from 640px and under them below. No other card has a picture |
| 5 | Trust cards | Three numbered cards, each with a title, short text and a button | Three cards from `home.trust`, each with a title, short text and a text link. No numbers: the three are reasons, not steps. Three columns from 768px |
| 6 | Latest notices | Three cards showing date, linked title and a "read" link. The first is labelled as the newest. A link leads to the full list | The three newest published notices from the database. "View all notices" goes to `/news`. Hidden when there are none |
| 7 | Featured links | Three columns, each with a small label, title, subtitle, description and one or two links, mostly to the organisation's other websites | Up to three cards from `home.featured`. The subtitle and the description are left out when empty. Hidden when it is `null` |
| 8 | Values | Full-width photo with a caption band, then three numbered cards with a heading and one line each, and one button | From `home.values`. The heading, then the photo at 4:3 with the caption beside it as a large statement, then up to four numbered cards, because the client's mission has four points. A card's line of text is optional. The button goes to `/about` |
| 9 | Contact call to action | Heading, short text and one button that starts an email | A band on the brand green. The filled button is a `mailto:` link to `site.email`. The main phone number is a quiet button beside it |

"Read notice" links include the notice title for screen readers, so no two links on the page have the same accessible name.

### 6.2 About Us

*Reference:* a long, single-column text page: history, mandate, a numbered list of functions,
then vision, mission and goal as three short blocks, a list of core values, and two profile cards
with a photo, name and title. Several blocks are repeated on the reference page. Do not repeat them.

- Page header, then the parts of `src/content/about.ts` in this order: introduction; the sections written as text, such as why the association exists (`#why`) or a mandate (`#mandate`); functions as a numbered list; vision, mission and goal; core values; the history timeline (`#history`); the leadership structure; the standing committees (`#committees`); the partners (`#partners`); the sponsors (`#sponsors`); the officials of 2024/2025 (`#officials`); leadership by year (`#past-leadership`)
- A part with no content is not rendered
- The layout follows the design made in Google Stitch (section 10.1). The parts sit on white and on the tinted surface in turn, with white cards on the tint and tinted cards on white. Body text is Markdown, at a comfortable reading width
- A section written as an opening line and a list whose entries each start with a title in bold, as "Why It Exists" is, shows as that line and a row of numbered cards, one for each entry (`leadList()` in `src/lib/lead-list.ts`). Any other section shows as running text
- Vision, mission and goal are tinted cards side by side from 768px, each with its name as a heading
- History timeline, from `about.events`: a list in date order, oldest first, joined by a line down the side. Each entry is a white card with its date, a title, an optional line of detail and up to 16 photos in a photo grid (section 10.4). The first four are laid out together. Any more are under a button, "More photos (n)", which opens a grid of them, two to a row and four from 768px, each cut to 3:2. The button's name for a screen reader ends with the event's title, so no two are alike. An entry can also carry a document, such as a letter, from `document`, under its photos: what it is, in a short bold line that names the group of pages, then a picture of each page, whole, on a panel the shape of an A4 page that is white in both themes, as paper is. Two pages to a row on a phone, four from 640px and six from 1024px, so they stay the size of a preview. Each page opens full size in a new tab, as its own file or as a copy from Cloudinary 1600px wide, so it can be read. While Cloudinary is not set up a page is not a link
- Leadership structure, from `about.roles`: one tinted card for each role, with its title and what the role does. A role's holder shows only when `holder` is set, as Stitch drew it: the portrait, if there is one, at the top of the card above the role's title, as a square on a soft tint that never grows past 320px; then, under a rule at the foot of the card, the name, an optional line under it, and "Read biography" when there is a `bio`. Each card is as tall as its own content, so a card with a portrait is taller than one without. The biography opens in place, in a `details` element with no script, and while it is open its card takes the whole row so the text is a comfortable width. There is no profile page and no pop-up. No one is named without their agreement: a person's own biography, supplied by the client through Evans, counts as it
- Standing committees, from `about.committees`: a white card each, with its name and its points, each with a tick. A committee's `officer`, if set, shows under its points: the portrait as on the leadership cards, the label "National Officer", the name, the line under it, and "Read biography" opening in place; while the biography is open the card takes the whole row
- Partners, from `about.partners`: a tinted card each, with its name and, when it has one, a line on what the partnership covers. A partner's logo, when it has one, is shown whole on a white panel above the name, in both themes, because logos are made to be seen on white. The panel keeps a 3:2 shape whatever the logo's shape. Partners with a logo come first, then the rest, each group in the order of the content. Four columns from 1024px and three from 640px. Below 640px each partner is a row, with its logo beside its name, so the logos stay a sensible size and long names wrap whole
- Sponsors, from `about.sponsors`: laid out as the partners are, with logos first, but on the tinted surface with white cards, so the two lists are not read as one. A sponsor's line, when it has one, is shown under its name. Sponsors are not listed on What We Do. They were apart from the partners from 13 December 2026, when the client said the two had been combined
- Officials 2024/2025, from `about.officials`, on the plain surface: a heading, then a card each with the name, the position and the institution, in a grid of one column, two from 640px and three from 1024px. Only these three fields are kept. The client's spreadsheet also held personal emails and phone numbers, which are never put on the site or in the repository
- Leadership by year, from `about.leadershipHistory`, on the tinted surface: a heading, then a white card for each year with its main office holders (name, position, institution), in a grid of one column and two from 768px
- Ends with a tinted strip that asks "Have a question for us?" and links to Contact Us. A rule along its top keeps it apart from the sponsors above it

The timeline, the leadership structure, the committees and the partners were added on 5 December
2026 from the content brief (section 4), and built the same day. They replace the grid of
leadership cards with a photo, name and title, and `about.leadership` is gone. Site search covers
them (section 6.7).

### 6.3 Services

The reference site has no single services page. Its services grid links to separate inner pages,
which are outside this scope. This page takes their place.

- Page header with a one-line introduction
- One white card per entry in `services`, in order, on a tinted background, each with its number (matching the home grid) large and in the accent green, its title, description, an optional list of points in a tinted box, and an optional link
- From 1024px the cards are a grid of two columns. The first entry, and any entry with a description over 500 characters, more than five points or three or more pictures, takes the full width, and the rest sit in pairs. A narrow card with no partner is widened, so no row has a hole (`pairedSpans()` in `src/lib/grid.ts`)
- In a full-width card, up to five points sit beside a short description. A longer list goes under the text, in two columns
- An entry's pictures, from `photos`, sit under its text and points: each shown whole in a thin frame, two to a row, and in a full-width card three from 768px and four from 1024px. Each opens full size in a new tab, as its own file or as a copy from Cloudinary 1600px wide, so a certificate can be read. While Cloudinary is not set up a picture is not a link
- The points of Partnerships Across Borders are the partners on About Us that have a line on what the partnership covers, each as "name: line". Partners without one, which came as logos only and some of which are in Kenya, are not listed there (`src/content/services.ts`)
- Each card has `id` equal to its slug. The page's scroll padding keeps it clear of the floating header (section 5.3)
- From 1024px, a side list of links to the entries, in a card, stays in view under the header while the page scrolls. Below that width, a jump menu at the top instead. Their labels say "section", not "service": "Jump to a section" and "Sections on this page"

### 6.4 News & Notices

**Listing** at `/news`

*Reference:* breadcrumb, title and a one-line introduction, then a single column of ten rows per
page. Each row has the date, a short label naming the kind of post, the title as a link and a
truncated excerpt. No thumbnails, authors or tags. Numbered pagination with a next link.

- Each notice is a white card on a tinted background: category label, date, title as an H2 link, and the excerpt cut at three lines
- The cards are a grid of two columns from 768px and three from 1024px. On the first page the newest notice leads: its card is two columns wide, its label is filled, its title is larger and it ends with a "Read notice" link. The last card widens to finish its row, and a notice that is the only one takes the whole row
- With more than one page, a small pill above the grid says which page this is. The pagination is centred under the grid
- The excerpt is `summary` when set. Otherwise it is the first 160 characters of the body as plain text, cut at a word boundary, with an ellipsis
- Ten rows per page. Page 1 is `/news` and later pages are `/news/page/2` and so on. A page number past the end shows the not-found page
- Pagination with previous, numbered pages with long runs collapsed, and next, in a `nav` labelled "Pagination"
- With no notices, show a state card (section 10.4) that says there are none yet, with links to Home and Contact Us

**Single notice** at `/news/[slug]`

- Breadcrumb: Home, News & Notices, the notice title
- One narrow column, up to 896px, centred on a tinted background, as Stitch drew it. The page header lines up with it (section 5.5)
- H1 title. Then a white card that opens with the date and the category label
- Body rendered from Markdown: headings, paragraphs, lists, links, bold, italics and tables. Raw HTML in the body is not rendered. In a notice a quotation is a tinted panel in the heading typeface, and a numbered list is a grid of numbered cards, two columns from 768px
- A download button when `attachment_url` is set, labelled with `attachment_label` or "Download attachment"
- When the attachment is an image, also show it under the body in a card of its own, centred and up to 576px wide, with `attachment_label` as its alternative text
- Links to the previous and next notices, each a card with the notice's title, and a centred link back to the listing
- An unknown, unpublished or future-dated slug shows the not-found page

### 6.5 Downloads

*Reference:* breadcrumb, title and a one-line introduction, then about fifty documents grouped
under bold headings. Each document is a plain text link showing only its title. Most are PDFs.
There is no filter or pagination.

- Page header with a one-line introduction
- One section per category that has published documents, ordered by `sort_order` then name. The sections are tinted and white in turn, across the full width
- Each document is a card that is one link: a file icon, its title, and the file type and size when known, for example "(PDF, 240 KB)". White cards on a tinted section and tinted cards on a white one, in three columns from 1024px and two from 640px
- Links open in a new tab
- With more than four categories, add a jump list of category names at the top, as a row of tinted links with arrows
- With no documents, show a state card (section 10.4) that says there are none yet, with links to News & Notices and Contact Us

### 6.6 Contact Us

*Reference:* two blocks, one for the physical address and one for contact details (postal address,
telephone, and email as a link), and a small map image that opens Google Maps. No contact form
and no opening hours. A sidebar of recent posts on the reference page is a leftover of its
platform and is not copied.

- Page header, with no introduction under the title
- A heading over the cards: `pages.contact.intro`, which is the draft line "We would love to hear from you.", or "Contact details" when it is empty
- One white card for each way to reach the association, on a tinted background, three to a row from 1024px. Each has an icon, its name as an H3 and the detail:
  - "Phone", one card for each of up to two numbers, with a "Call" button that is a `tel:` link
  - "Email", with an "Email us" button that is a `mailto:` link
  - "Postal address", when `site.postalAddress` is set
  - "Visit us", the physical address, when `site.physicalAddress` has lines
  - "Opening hours", when `site.hours` is set
- "Follow us": one wide card with a link to each account in `site.socials`. Hidden when there are none
- Map: a static image that links to `site.mapUrl` in a new tab, under the heading "Find us". No embedded interactive map. Hidden when `site.mapUrl` is empty or `site.mapImage` is left out
- The client has no office (section 7.1), so the page now shows the phone, the email address and the postal address only
- No form

### 6.7 Search

- Results page at `/search?q=`, reached from the header form
- Trim the query and limit it to 80 characters. Under two characters, show the form with a prompt
- Results in three groups, each with a count: Pages, Notices, Documents
  - Pages: matches against an index built from the page content. It covers each page's title and description, each service's title and summary, and the text that Home, About Us, each service and Contact Us show. A match in a title comes first, then one in a description, then one in the rest of the text. Placeholder text is never searched
  - Notices: Postgres full-text search on title, summary and body, published rows only, best match first, up to 20
  - Documents: match on title, published rows only, up to 20
- The page's own search field is large, with the word "Search" on its button, in a white card with the count of results under it
- Each result is a white card on a tinted background, with a linked title and a line of context. Pages sit three to a row from 1024px, each with a small "Page" label. Notices sit two to a row and show their date. Documents are one to a row, with a file icon and their category
- No results: say so in a state card (section 10.4), and offer links to News & Notices, Downloads and Contact Us
- The page is never indexed by search engines

### 6.8 Not found and errors

Both are one state card (section 10.4), centred on a tinted background that reaches down to the
footer, as Stitch drew the not-found page.

- Not-found page: a short message, the search form, and links to Home, News & Notices and Contact Us
- Error page: a short apology, a retry button and a link to the home page. Never show a stack trace or database message to visitors
- The dashboard has the same error card, inside its own bar and menu, with a link back to its overview. If the dashboard cannot be drawn at all, the card stands alone
- If the document itself cannot be drawn, a last-resort page shows the same card without the header and footer

### 6.9 Style guide

`/styleguide` shows the colour tokens, type scale, buttons, links, cards, numbered cards, labels,
icon tiles, the state card, the photo grid, the loading outline, the page header, pagination and the
search field,
in both themes. It exists for the client's design review
and for checking changes. It is never indexed and is not linked from the site.

## 7. Content files

The built-in version of all client wording, links and image IDs lives in `src/content/`. The admin
dashboard saves changed versions in the database (section 15.4), and pages read whichever applies
with `getContent()`. The shapes below are the starting point, and `src/content/types.ts` holds them
as code. They may be refined in code, as long as this section and `src/content/schema.ts`, which
describes every field for the dashboard, are updated in the same commit.

```ts
// Shared
type Link = { label: string; href: string };   // a site path, a full URL, a mailto: or a tel: link
type Img = { id: string; alt: string };        // Cloudinary public ID, or a path under /placeholders

// site.ts exports `site`, of type Site
type Site = {
  name: string;                 // full name of the organisation
  shortName: string;            // short name or acronym, used in page titles
  tagline: string;
  description: string;          // one sentence, used by search engines and the footer
  phones: string[];             // one or two
  email: string;
  physicalAddress: string[];    // one entry per line
  postalAddress: string;
  hours?: string;
  mapUrl: string;               // Google Maps link. Empty when there is no office
  mapImage?: Img;               // left out when there is no map
  socials: { platform: "facebook" | "x" | "instagram" | "linkedin" | "youtube" | "tiktok"; href: string }[];
};

// navigation.ts exports `buildNavigation(content)`, which works out `mainNav: NavItem[]`,
// `quickLinks: Link[]` (up to 4) and `footer: Footer` from the content.
// footer.ts exports `footer`, of type FooterContent: the button, the links under it and the
// second list. The first list follows the pages.
// defaults.ts exports `defaultContent`, of type Content: all six documents together.
type NavItem = Link | { label: string; children: Link[] };
type Footer = {
  cta?: Link;                   // left out when the client wants no button
  featuredLinks: Link[];        // up to 3
  columns: [{ heading: string; links: Link[] }, { heading: string; links: Link[] }];
};

// pages.ts exports `pages`, of type Pages: the text each inner page needs for its
// header, its metadata and site search. The home page uses `site` instead
type PageText = {
  title: string;                // the H1, the breadcrumb label and the page's name in the menu
  searchTitle?: string;         // its name in search results and the browser tab, when `title` says too little
  intro?: string;               // one line under the H1
  description: string;          // one sentence for search engines, share previews and site search
};
type Pages = {
  about: PageText; services: PageText; news: PageText;
  downloads: PageText; contact: PageText; search: PageText;
};

// home.ts exports `home`, of type Home, and `conference`, of type ConferenceEvent, for search engines
type Home = {
  hero: { headline: string; intro: string; primary: Link; secondary: Link; image: Img };
  band: { lineOne: string; lineTwo: string; image: Img };
  callout: { heading: string; text: string; link: Link } | null;
  servicesHeading: string;
  trust: { heading: string; cards: { title: string; text: string; link: Link }[] };
  noticesHeading: string;
  featured: {
    heading: string;
    items: { label: string; title: string; subtitle?: string; text: string; links: Link[] }[];
  } | null;
  values: { heading: string; image: Img; caption: string; cards: { title: string; text: string }[]; link: Link };  // up to 4 cards
  cta: { heading: string; text: string; buttonLabel: string };
};

// services.ts exports `services: Service[]`
type Service = {
  slug: string;
  title: string;
  summary: string;              // one line, for the home grid and search
  description: string;          // Markdown
  points?: string[];
  link?: Link;
  image?: Img;                  // a poster or photo, shown whole on the home page's large first card
  photos?: Img[];               // up to 12 pictures under the entry on What We Do, such as certificates
};

// about.ts exports `about`, of type About
type About = {
  intro: string;                                                // Markdown
  sections: { id: string; heading: string; body: string }[];    // parts written as text: why, mandate
  functions?: string[];
  statements: { vision?: string; mission?: string; goal?: string };
  values?: { label: string; text: string }[];
  events?: {                                                    // the history timeline, oldest first
    date: string;                                               // as it reads: "8 Mar 2024", "Mar 2024", "2024"
    title: string;
    detail?: string;                                            // the place, and a line about the event
    photos?: Img[];                                             // up to 16; the first four laid out, the first largest, and any more under "More photos"
    document?: {                                                // a document about the event, such as a letter, under the photos
      title: string;                                            // what it is
      pages: Img[];                                             // a picture of each page, in order, up to 12; each opens full size
    };
  }[];
  roles?: {                                                     // the leadership structure
    title: string;
    text: string;                                               // what the role does
    holder?: {                                                  // only with the person's agreement
      name: string;
      note?: string;                                            // a line under the name, such as other positions
      image?: Img;                                              // a portrait, cut to a square
      bio?: string;                                             // Markdown, opened in place under "Read biography"
    };
  }[];
  committees?: {
    name: string;
    points: string[];                                           // up to 10
    officer?: { name: string; note?: string; image?: Img; bio?: string }; // the committee's National Officer, only with their agreement
  }[];
  partners?: {
    name: string;
    text: string;                                               // what the partnership covers, or empty. With it, the partner is also listed on What We Do
    logo?: Img;                                                 // a path under /brand/partners, or a Cloudinary ID
  }[];
  sponsors?: {                                                  // after the partners, in a part of their own
    name: string;
    text: string;                                               // a line on the sponsorship, or empty
    logo?: Img;                                                 // a path under /brand/partners, or a Cloudinary ID
  }[];
  officials?: {                                                // the officials of 2024/2025, last on the page
    name: string;
    position: string;
    institution: string;
  }[];
  leadershipHistory?: {                                        // each year's main office holders, last on the page
    year: string;                                               // such as "2024/2025"
    officers: { name: string; position: string; institution: string }[];
  }[];
  // `leadership?: { name: string; title: string; image: Img }[]` was retired on 5 December 2026:
  // a holder is now named on a role. The type keeps it until the About Us page is rebuilt.
};

// ui.ts exports generic interface labels such as "Search", "Read notice", "Back to top" and "Menu"
```

### 7.1 Known so far

From the client's logo and the heading of its conference poster, received on 1 December 2026:

- `site.name` is "Kenya Nutrition and Dietetics Students Association". The poster writes it with "and"; the lettering inside the logo uses an ampersand
- `site.shortName` is "KENDSA"

From the client's two conference posters and the announcement texts that went out with them, received the same day:

- `site.email` is `kendsaofficial@gmail.com`. The announcement gives it for enquiries and for abstract submissions
- `site.phones` holds one number, `+254 733 973 038`, which the announcement writes as 0733 973 038

One poster gives the name on the association's payment accounts as "Association of Nutrition and
Dietetics Students of Kenya". The site uses the name above, which is the one on the logo and the
posters. Evans confirmed this on 1 December 2026 (section 14, D9).

From the client's two presentations, received on 3 December 2026 (content brief, section 1):

- `site.tagline` is "Advancing Nutrition and Dietetics in Kenya and Beyond"
- `site.description` is "A professional, student-led national association, established in 2023 to represent nutrition and dietetics students in Kenya."
- `site.socials` is empty until Evans has the link to each profile from the client. The client's documents give different handles for the same platforms, so no link is safe to publish. This replaces the Instagram link recorded here earlier
- KENDSA has no physical office. Evans said so on 5 December 2026, and the client's own material says it has "no permanent office". So `site.physicalAddress` and `site.mapUrl` are empty and `site.mapImage` is left out: the footer and Contact Us show no address to visit and no map. The postal address is still a placeholder, until the client says whether it has one

The client's material says that KENDSA works "under the mentorship of KNDI". The site may say so in
the client's words. Everything else in section 2 still holds: the site carries KENDSA's own name
and branding on every page, uses none of KNDI's wording and offers none of KNDI's services.

For everything else, `docs/CONTENT_BRIEF.md` maps the client's material onto the content files:
the home page, what KENDSA does, About Us, the history timeline and the conferences. It also lists
what must not go on the site and the questions still open with the client. Anything in
`src/content/` that is not in the brief or in section 7.2 is a placeholder or a draft (section 7.3).

### 7.2 The 2027 conference

The client has announced its 2027 conference three times: first the theme, then a call for
abstracts, then the registration details. The first two are a poster with a short text each, and
the third, of 6 December 2026, is a poster alone. They are the first real content for the site. The
poster files are in `docs/client-material/`. The facts:

| | |
| - | - |
| Event | The 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027 |
| Dates | 3 and 4 March 2027 |
| Venue | Kisii University, also named as the collaborating institution |
| Theme | Nutrition in Transition: Advancing Climate-Resilient Food Systems, Precision Therapeutics, Sustainable Financing, and Future-Ready Practice |
| Abstract submission deadline | 30 January 2027 |
| Notification of acceptance | 20 February 2027 |
| Full paper submission | 27 February 2027 |
| Abstract submission fee | Students KES 200, professionals KES 1,000 |
| Condition | Every abstract must come with proof of payment: an M-Pesa or Equity Bank confirmation message |
| Enquiries and submissions | `kendsaofficial@gmail.com`, 0733 973 038, and Instagram `@KENDSA` |
| Registration deadlines | Early bird 28 December 2026, late bird 2 March 2027, then onsite |
| Registration fees | Set by deadline, by accommodation and by who registers: student, recent graduate or professional. The fees are in notice 3 |
| Registration payment | By M-Pesa. The details are on the registration poster |

Sub-themes, in the poster's wording:

1. Climate Resilient Food Systems and Sustainable Agri-Nutrition
2. Precision Nutrition, Nutrigenomics and Personalized Care
3. Metabolic Therapeutics, Pharmacology and Medical Nutrition Therapy
4. Nutrition Financing, Domestic Resource Mobilization and Health Economics
5. Food Environment Reform, Ultra Processed Foods and Regulatory Policy
6. Professional Readiness for Future Nutrition Practice

**The notices.** Each announcement becomes a notice. The texts below are the client's own, with
the emoji and hashtags removed, the shouted capitals lowered and the sub-themes added from the
poster. The client's posts place the ampersand in the event's name in different spots, so the site
uses one form throughout. Phase 4 writes both as `db/migrations/002_conference_notices.sql`,
published and in the category "Conference", so the staging site shows them. The client checks them
at the staging review.

Each notice is dated the day it goes onto the site, with the theme notice set one minute earlier so
that the call for abstracts lists first. If the client wants the original announcement dates shown,
Evans supplies them.

**Notice 1: the theme.**

- Title: Theme announced for the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027
- Slug: `conference-theme-2027`
- Summary: The theme of the 2027 conference is Nutrition in Transition. The conference is at Kisii University on 3 and 4 March 2027.
- Attachment: `docs/client-material/conference-theme-poster.jpg`, labelled "Conference theme poster". Evans uploads it in Phase 7
- Body:

```markdown
The wait is over! The theme is here!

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
- Phone: 0733 973 038
```

The theme poster misspells two words in the sub-themes. The list above uses the spellings from the
call for abstracts poster.

**Notice 2: the call for abstracts.**

- Title: Call for abstracts: 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027
- Slug: `call-for-abstracts-2027`
- Summary: Abstracts are invited for the conference at Kisii University on 3 and 4 March 2027. The submission deadline is 30 January 2027.
- Attachment: `docs/client-material/call-for-abstracts-poster.jpg`, labelled "Call for abstracts poster". Evans uploads it in Phase 7
- Body:

```markdown
Do you have research, innovative ideas, or evidence-based insights that can shape the future of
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

Research. Innovate. Transform.
```

The sentence "Payment details are on the conference poster" was added for the website and is not
in the client's text.

**Notice 3: the registration details.** Added on 6 December 2026 from the client's poster, which
Evans supplied without a text. Every date and fee is the poster's. The opening sentence, the
headings and the sentences under "Payment" were written for the website. The poster's table is
three short lists here, one for each period, so that every fee shows on a phone: a table with a
column for each fee is wider than a 360px screen. The poster calls its three
periods "Early Bird", "Late Bird" and "Onsite Bird", and the notice says "Onsite" for the third.
`db/migrations/005_registration_notice.sql` adds it, published and in the category "Conference",
dated the moment the migration runs, so it lists first. Evans runs the migration on the live
database, or says that Claude may.

- Title: Registration details: 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027
- Slug: `conference-registration-2027`
- Summary: Registration fees for the conference at Kisii University on 3 and 4 March 2027. The early bird deadline is 28 December 2026.
- Attachment: `docs/client-material/registration-details-poster.jpg`, labelled "Registration details poster". Evans uploaded it to Cloudinary on 6 December 2026 as `prices`
- Body:

```markdown
These are the registration details for the 4th Annual KENDSA Scientific Food and Nutrition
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
- Instagram: @KENDSA
```

**The home page.** Since 9 December 2026, on Evans's instruction, `home.callout` announces
registration and opens the client's own registration form. Until the client says otherwise, it is:

- Heading: Registration is now open
- Text: Register for the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards, Kisii University, 3 and 4 March 2027. Early bird fees end on 28 December 2026.
- Link: "Register for the conference", to `https://forms.gle/ifSwWM25khuYdRo49`

The wording is a draft. The form is a Google Form that the client runs: it takes registrations,
requests for accommodation and payment details. The site only links to it
and builds none of it, so section 3.2 is unchanged. It opens in a new tab, as every link to another
site does.

The last sentence of the text is out of date after 28 December 2026: the late bird deadline is
2 March 2027. After the conference the whole callout is out of date, and Evans decides with the
client whether it then points to something else or is hidden. Until 9 December 2026 the callout
announced the call for abstracts, which the hero's second button, the conference's entry on the
services page and the footer still open.

**Payment details.** The call for abstracts poster carries the M-Pesa and bank details for the fee,
and the registration poster carries the M-Pesa details for registration. The notices do not, so
each sends readers to its poster. Do not type those details into code,
content files or these docs, because a mistyped account number sends people's money to the wrong
place.

Taking submissions or payments on the site is outside the scope (section 3.2).

### 7.3 Placeholders and drafts

- Text the client has not supplied is written as `[[TODO: what is needed]]`, for example `[[TODO: hero headline, up to 10 words]]`
- Where Evans asks for it, Claude writes draft wording in place of a placeholder, so that the pages can be reviewed as a whole. Each piece is wrapped in `draft()` from `src/content/draft.ts`, which returns the text unchanged. Evans asked for this on 1 December 2026, for every text placeholder
- A draft says only what the client's own material or public sources support, in Claude's own words. It never gives a person's name, a number, a founding date, an address, a legal status or a quotation. Where the layout needs one of these, the draft is a stand-in such as "Name to be confirmed"
- When the client approves a draft, take the wrapper off. When the client sends its own wording, replace the whole call
- The content brief marks its lines in three ways. The client's own wording, in quotation marks, goes in as written with no wrapper. A line marked **Draft** was put together from the client's facts, and is wrapped in `draft()`. A line marked **Confirm** is an open question: where a field needs a value, it is a `[[TODO: ...]]` placeholder, and where the content is optional it is left out until the client answers
- `npm run content:check` lists every placeholder and draft left in `src/content/` and exits with an error if there are any. It counts `[[TODO: ...]]` text, image IDs that still point at `/placeholders`, and calls to `draft()`
- Before launch, each of the six content documents must either have been saved in the admin dashboard by the client (section 15.4), which replaces its file, or pass `content:check`. The dashboard's overview lists the documents that are still the built-in draft
- A section the client may not want, such as the featured links, starts with placeholders so that it shows at the design review. If the client does not want it, set it to `null` or delete it
- Placeholder images are plain, neutral shapes in `public/placeholders/`. Do not use stock photos of people, and do not use images from the reference site

## 8. Database

### 8.1 Set-up

Neon Postgres, added to the Vercel project from the Vercel Marketplace, on the free plan to start.
The integration adds the connection strings to the Vercel project (section 13). The optional
extras offered during set-up, such as Auth and Realtime, are not needed.

Queries use `@neondatabase/serverless`. There is no ORM. Schema changes are numbered SQL files in
`db/migrations/`, applied by `npm run db:migrate` over the direct connection and recorded in a
`schema_migrations` table so each file runs once.

### 8.2 Tables

```sql
-- db/migrations/001_init.sql
create table notices (
  id               bigint generated always as identity primary key,
  slug             text not null default '' unique
                     constraint notices_slug_format
                     check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and slug <> 'page'),
  title            text not null,
  category         text not null default 'Notice',
  summary          text,
  body             text not null,                      -- Markdown
  attachment_url   text,
  attachment_label text,
  published_at     timestamptz not null default now(),
  is_published     boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  search           tsvector generated always as (
                     setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
                     setweight(to_tsvector('english', coalesce(summary, '')), 'B') ||
                     setweight(to_tsvector('english', coalesce(body, '')), 'C')
                   ) stored
);
create index notices_listing_idx on notices (published_at desc) where is_published;
create index notices_search_idx on notices using gin (search);

create table download_categories (
  id         bigint generated always as identity primary key,
  name       text not null unique,
  sort_order integer not null default 0
);

create table downloads (
  id           bigint generated always as identity primary key,
  category_id  bigint not null references download_categories (id),
  title        text not null,
  file_url     text not null,                          -- full URL, or a path such as /downloads/form.pdf
  file_type    text,                                   -- 'PDF', 'DOCX', 'XLSX'
  file_size_kb integer,
  sort_order   integer not null default 0,
  is_published boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index downloads_category_idx on downloads (category_id, sort_order, title);
```

Also in the first migration:

- A trigger that fills an empty `notices.slug` from the title, in lowercase with hyphens, and adds a number when that slug is taken. It never changes a slug that is already set, so a published address never moves. It rejects the slug `page`
- The slug defaults to empty, so a row added in the Neon console without one gets its slug from the title. A slug typed by hand must be lowercase letters, numbers and hyphens, or the database refuses the row
- A trigger that sets `updated_at` on every update, on `notices` and `downloads`

What visitors can see:

- A notice shows only when `is_published` is true and `published_at` is not in the future. A notice dated ahead appears by itself when its time comes
- A download shows only when `is_published` is true
- Notices are ordered newest first by `published_at`, then by `id`

### 8.3 Data functions

`src/lib/data/` is the only place that queries the database. It exports typed functions and
nothing else touches SQL:

| Function | Returns |
| - | - |
| `getLatestNotices(limit)` | The newest published notices, for the home page |
| `getNoticesPage(page, pageSize)` | One page of the listing, with the total count |
| `getNoticeBySlug(slug)` | One notice with its previous and next neighbours, or `null` |
| `getAllNoticeSlugs()` | For the sitemap |
| `getDownloadsByCategory()` | Categories in order, each with its published documents |
| `searchNotices(query)` and `searchDownloads(query)` | Search results for section 6.7 |

Every query is parameterised. Rows are mapped to plain TypeScript types before they leave this folder.

### 8.4 Caching

- Pages that read the database are prerendered and served from cache. They refresh in the background no more than every 10 minutes, with no redeploy
- A notice the client adds therefore appears within about 10 minutes
- Use the caching approach that the installed Next.js version recommends, and read its bundled docs first. Record the choice under "Decisions made" in the build plan
- As built: Cache Components. Each data function is marked `use cache` with the `content` lifetime from `next.config.ts`: refreshed at most every 10 minutes and kept for 30 days. Notice pages and list pages set `ensureStatic = 'navigation'`, so a page that was not built ahead is built whole on its first visit, and an address with nothing behind it returns a real 404
- Search results are rendered on each request and are not cached
- The search page is sent complete, not streamed, so that it works without JavaScript. The root layout's Suspense boundary around the document does this

Neon's free plan pauses the database after a few minutes without queries, and the first query after
a pause is slower. Caching keeps that delay away from ordinary page views.

### 8.5 Working without a database

- When `DATABASE_URL` is not set, the data functions return the sample rows in `db/sample-data.ts` and log one warning. This lets the site be built and reviewed before the database exists, and lets the build run in CI
- Sample rows are plainly samples, with titles such as "Sample notice: office closure dates". They never say anything that could pass as a real statement by the client
- The fallback data also holds the real notices in section 7.2, so the home page's links to them have a page to open before the database exists
- On the launched site, which is any build where `ALLOW_INDEXING` is `true`, a missing `DATABASE_URL` is an error that fails the build. Sample data is never served there. Before launch the same Vercel environment serves the staging site, which runs on sample data until the database is added

### 8.6 How the client updates content

The client's officers sign in to the admin dashboard at `/admin` (section 15) and change notices,
documents and page wording there. A change shows on the site at once.

`docs/CLIENT_GUIDE.md` explains the steps. The Neon console is for Evans only, for migrations and
repairs.

## 9. Images and documents

### 9.1 Photos

- Photos are stored in Cloudinary and referenced in content by public ID
- One image component in `src/components/ui/` renders them through `next-cloudinary`, so Cloudinary resizes and compresses them for each screen. Do not also send them through the default Next.js image optimiser
- The same component renders files under `/placeholders` with the standard Next.js image component, so pages work before Cloudinary is set up
- Every image has a width and height or a fixed aspect ratio, so the page does not jump as it loads
- A photo is cropped to the shape of its place, around what matters in it. A poster is not: the image component's `fit="whole"` asks Cloudinary to fit all of it inside the size, and the page shows it with nothing cut off
- Only the hero photo loads with priority. All others load lazily
- Suggested Cloudinary folders: `site/` for page photos, `people/` for leadership, `downloads/` for documents

### 9.2 Logo and icons

- KENDSA's logo is a round badge: a green ring carrying the full name, around a black disc with a green map of Kenya, with the short name at the foot
- The master file is `docs/kendsa-logo.png`: 1024 by 1024px, transparent outside the badge. It was made from the PDF the client supplied. Phase 2 copies it to `public/brand/logo.png` and generates the smaller sizes the site needs
- Use the logo as supplied. Do not redraw, recolour or crop it, and do not add effects to it
- The same file is used on light and dark backgrounds. On a dark background its black outer line disappears and the green ring remains, which is acceptable
- The centre of the badge is a small bitmap in the client's file, so the logo looks soft when shown large. Keep it at 200px wide or less. Ask Evans for the original artwork if a larger size is ever needed
- Leave clear space around the logo of at least a tenth of its width
- The lettering inside the badge cannot be read below about 120px wide. Wherever the logo is smaller than that, set "KENDSA" as text beside it
- Favicon and app icons are generated from the same file
- Partner logos are in `public/brand/partners/`, one file each, made on 13 and 14 December 2026 from the logos the client supplied, including five that George Omollo sent as sponsors (Stanbic Bank, RUFORUM, TAGDev 2.0, CESAAM and the Ministry of Health). Only the backdrop around each mark was changed: a near-white or black background reaching the edge of the picture became white, three stray lines from a screenshot were cut off, an Instagram handle and a watermark under one crest were left out, and each picture was trimmed to its mark and made no larger than 800 by 480px. A mark on a block of its own colour, such as Brookside's blue or LMMU's grey, keeps its block. The artwork itself is as supplied. Logos that came as JPEG pictures stay JPEG. They are referred to by path, such as `/brand/partners/kndi.png`, and go through the standard image component like the placeholders, so they need no Cloudinary upload
- Interface icons come from one icon set and are used only for search, menu, arrows, the theme switch, phone, email, map pin and file

### 9.3 Documents

- Upload documents to the `downloads/` folder in Cloudinary and put the delivery URL in `downloads.file_url`
- Free Cloudinary accounts block delivery of PDF and ZIP files by default. Evans has to switch on "Allow delivery of PDF and ZIP files" in the account's Security settings before any PDF link will work
- For a small, fixed set of files, `public/downloads/` in the repository is an acceptable alternative. Then `file_url` is a path such as `/downloads/form.pdf`

## 10. Design system

### 10.1 What carries over from the reference

The first version of the site followed the reference closely. On 5 December 2026 Evans asked for a
look that is catchier and more modern, with the same pages and sections, and for the designs to
come from Google Stitch. They are in his Stitch project "KENDSA website redesign": the home page,
"Editorial Bento & Deep Green", and one screen each in the same style for About Us, What We Do,
News & Notices, a single notice, Downloads, Contact Us and Search. Each page is built to match its
screen. Stitch's filler text, names, numbers and photos were not used: the content is the client's.

Still carried over from the reference:

- The same pages, the same parts of the header and footer, and the same nine sections on Home
- Two-digit numbers on cards where other sites would use icons, now in a small tile
- A full-width photo band with text laid over it
- Generous white space
- A dark footer

New in version 1.5:

- A header that floats as one rounded bar and stays in view
- Deep green opening sections: the hero, the page header and the closing band
- Headings in a second, heavier typeface
- Rounder shapes: pill buttons and fields, and cards with 16px corners and a soft shadow
- A services grid that leads with one large card

### 10.2 Colour tokens

Colours are CSS variables in `src/app/globals.css`, mapped into Tailwind. Components use the roles,
never the values.

KENDSA's colours are green, black and white. The values below were taken from the logo on
1 December 2026: the accent is the green of the logo's ring, and the light-theme primary is the
green of its map. The client's own posters use a pale green background, dark green headings and
black labels with white text, and this palette follows the same lines. It is a proposal for the
design review and the client has not approved it yet.

| Token | Role | Light | Dark |
| - | - | - | - |
| `--color-bg` | Page background | `#ffffff` | `#0a0f0c` |
| `--color-surface` | Tinted panels and cards | `#f3f7f4` | `#121a15` |
| `--color-text` | Body text and headings | `#0e1410` | `#e9f0ea` |
| `--color-text-muted` | Secondary text | `#4c5a51` | `#a2b2a7` |
| `--color-border` | Card and divider lines | `#d4dfd7` | `#24322a` |
| `--color-primary` | Buttons and links | `#026b09` | `#3ccb74` |
| `--color-on-primary` | Text on primary | `#ffffff` | `#04130a` |
| `--color-accent` | The logo's green. The highlight strip, chips, decorative lines and large fills | `#11a24a` | `#11a24a` |
| `--color-on-accent` | Text on the accent | `#04130a` | `#04130a` |
| `--color-footer-bg` | Footer background | `#050807` | `#050807` |
| `--color-footer-text` | Footer text and links | `#e8efe9` | `#e8efe9` |
| `--color-focus` | Focus ring. The same green as the primary, except on the footer, the brand green and the accent strip, where it takes that surface's text colour | `#026b09` | `#3ccb74` |
| `--color-brand` | The brand surfaces: the block under the header, the hero, the page header, the large services card and the closing band | `#026b09` | `#026b09` |
| `--color-brand-deep` | The top bar | `#014d06` | `#014d06` |
| `--color-on-brand` | Headings, links and the filled button on the brand surfaces | `#ffffff` | `#ffffff` |
| `--color-on-brand-muted` | Running text on the brand surfaces | `#d3f2d5` | `#d3f2d5` |
| `--color-logo-panel` | The panel under a partner's logo on About Us. White in both themes, because logos are made to be seen on white | `#ffffff` | `#ffffff` |
| `--color-paper` | The panel behind each page of a document in the History timeline. White in both themes, as paper is | `#ffffff` | `#ffffff` |

Rules that keep text readable:

- The accent green is too light for small text on a light background. Use it for text only at 28px and larger. For smaller text use the primary colour. A card's number is in the primary colour on a tile tinted with it
- Text on the accent is `--color-on-accent`. White on the accent is allowed only at 24px and larger, as in the logo
- Links in the footer use `--color-footer-text`. The light-theme primary is too dark to read on the footer
- Buttons on the footer use the accent with `--color-on-accent` text, because the light-theme primary nearly disappears there (2.98 to 1)
- The brand surfaces are the same green in both themes, as the footer is dark in both. White on `--color-brand` is 6.7 to 1 and `--color-on-brand-muted` on it is 5.6 to 1. The quiet button there is white text on the brand green lightened by a tenth, which stays above 4.5 to 1, also on hover
- White on the accent is only 3.3 to 1, so the highlight strip uses `--color-on-accent` for all its text (5.7 to 1) and a dark button
- Form fields are outlined in `--color-text-muted`, because `--color-border` is too faint to mark the edge of a control

Every pairing in the table was checked by calculation. Text pairings reach at least 4.5 to 1 in
both themes. After any colour change, the accessibility
tests must report no contrast failures in either theme.

### 10.3 Type and spacing

- Two families, both loaded through `next/font` so they are served from the site itself: Inter for text, at weights 400 and 600, and Plus Jakarta Sans for headings, at weights 700 and 800. The client has not approved either yet (section 14, D2)
- Sizes: the display size, for the home page's headline and its closing band, from 2.25rem on phones to 3.75rem on desktop; H1 from 2rem to 3.25rem; H2 from 1.75rem to 2.5rem; H3 from 1.25rem to 1.5rem; body 1rem with 1.6 line height; small text 0.875rem
- Navigation items: 0.9375rem, weight 600, sentence case. Small labels, such as the footer's column headings: 0.75rem, weight 700, capitals, letter-spaced
- Content width up to 1200px, with side padding of 16px on phones, 24px on tablets and 32px on desktop
- Vertical space between sections: 48px on phones and 80px on desktop
- Corner radius: 16px on cards, 24px on photos and large panels, and fully rounded buttons, fields and the header bar
- Shadows: a soft one under white cards and a deeper one under the header bar, photos and a card that is hovered
- Breakpoints are Tailwind's defaults: 640, 768, 1024 and 1280px

### 10.4 Components

| Component | Notes |
| - | - |
| Button | Primary (filled), secondary (outline) and text link with arrow, all fully rounded. Three more for coloured surfaces: filled and quiet on the brand green, and dark on the accent strip. Hover, active, focus and disabled states |
| Card | Surface background and a thin border, or white with a soft shadow on a tinted section. Lifts slightly on hover when the whole card is a link |
| Numbered card | Card with a two-digit number in a small tinted tile, set in tabular figures in the heading typeface |
| Chip | Small rounded label in three tones: accent for a flag such as "Latest", tint for a category on a white card, and filled for the category on the card that leads a list |
| Icon tile | An icon in a small rounded tinted square, in three sizes. Decoration, hidden from screen readers |
| State card | For a page or list with nothing to show: no notices, no documents, no search results, a missing page or a failure. A centred white card on a tinted section with an icon tile, a title, one or two sentences and the ways on. Its title is a heading at the level the page needs |
| Photo grid | One to four photos in one tidy block: the first is the largest and the rest sit beside or under it. Cloudinary cuts each photo to the shape of its tile. Any photos after the fourth wait under a "More photos" button, in a plain grid |
| Skeleton | Soft grey blocks in the outline of content that is on its way, beside a message for screen readers. Used by the dashboard while a page is fetched |
| Page header | Breadcrumbs, H1 and an optional introduction, on the brand green |
| Prose | Styles for rendered Markdown: headings, lists, links, tables, quotes |
| Pagination | See section 6.4 |
| Image | See section 9.1 |
| Search field | Label for screen readers, text field and button |

Every interactive element has a visible focus ring. Movement is slight, and is removed for visitors
who have asked their device to reduce motion.

## 11. Search engines, sharing and analytics

### 11.1 Metadata

- Page titles follow the pattern "Page name | `site.shortName`". The page name is `searchTitle` when it is set, otherwise `title`. The home page uses `site.shortName` and `site.name`. A notice whose title already names KENDSA does not get the short name again
- Each page has its own description. Notices use `summary` or the excerpt
- Canonical URLs are built from `NEXT_PUBLIC_SITE_URL`
- Share previews for Open Graph and X: a default image with the logo and the organisation's name on the footer colour, and for notices an image carrying the notice title

### 11.2 Structured data

- Home: `Organization`, built from `site`, and `WebSite`, with the short name as the site's name, so that search results can show "KENDSA"
- Inner pages: `BreadcrumbList`
- Notices: `NewsArticle` with headline, dates and the poster, or the default share image when there is no poster
- The notice named by `conference` in `home.ts`: `Event`, with the conference's days, venue and organiser

### 11.3 Sitemap

`/sitemap.xml` lists the six pages and every published notice. It leaves out `/search` and `/styleguide`.

### 11.4 Indexing switch

The site is reachable on a Vercel address long before launch, so search engines are kept out until
launch day.

- When `ALLOW_INDEXING` is anything other than `true`, `robots.txt` disallows everything and every page carries a `noindex` instruction
- When it is `true`, pages are indexable, except `/search` and `/styleguide`, which never are
- It is set to `true` on the Production environment only, on launch day

### 11.5 Analytics

- Google Analytics 4 loads only when `NEXT_PUBLIC_GA_ID` is set and `ALLOW_INDEXING` is `true`, so staging visits are not counted
- Load it the way the installed Next.js version's docs recommend for third-party scripts
- Search Console is verified with a DNS record where possible. Otherwise set `GOOGLE_SITE_VERIFICATION`, which adds the verification tag
- See section 14, D4, on a consent notice

## 12. Quality bar

### 12.1 Performance

- Lighthouse on a phone profile: 90 or more for Performance, and 95 or more for Accessibility, Best Practices and SEO, on Home, the News listing and one notice
- Largest Contentful Paint within 2.5 seconds and Cumulative Layout Shift under 0.1 on those pages
- JavaScript is sent to the browser only for interactive components

### 12.2 Accessibility

The target is WCAG 2.2 level AA.

- Landmarks, one H1 per page and headings in order
- A skip link as the first focusable element
- Everything works by keyboard, with a visible focus ring
- Menu and submenu buttons expose their open or closed state
- Touch targets of at least 44 by 44px in the header and navigation
- Text contrast of at least 4.5 to 1 in both themes
- Links make sense out of context. File links name the file type, and links that open a new tab say so
- The automated axe checks report no serious or critical issues on any route, in either theme

### 12.3 Browsers and devices

- Current Chrome, Edge, Firefox and Safari on desktop; Safari on iPhone; Chrome on Android
- Widths from 360px to 1440px and above
- Test by hand on at least one real Android phone and one iPhone before launch

### 12.4 Security

- Response headers on every route: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a `Permissions-Policy` that turns off camera, microphone and geolocation
- Only variables whose names start with `NEXT_PUBLIC_` reach the browser. Connection strings never do
- Markdown is rendered without raw HTML
- Search input is trimmed, limited in length and passed as a query parameter, never joined into SQL
- External links carry `rel="noopener noreferrer"`
- `npm audit` shows no high or critical issues at each **Stop and report**

### 12.5 When things fail

- If the database cannot be reached, cached pages keep being served
- If a search query fails, the search page shows a plain message and the rest of the site still works
- If a page fails, the visitor or the officer sees the error card of section 6.8, with a way to try again and a way out
- Errors are logged on the server with enough detail to trace, and never shown to visitors

## 13. Environment variables

| Name | Set where | Used for |
| - | - | - |
| `DATABASE_URL` | Added to Vercel by the Neon integration; `.env.local` on Evans's machine | Pooled connection string. All queries from the site |
| `DATABASE_URL_UNPOOLED` | Same | Direct connection string. Migrations and seeding only |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Vercel and `.env.local` | Cloudinary image delivery. Not a secret |
| `NEXT_PUBLIC_SITE_URL` | Vercel and `.env.local` | Canonical URLs, sitemap and share previews. `http://localhost:3000` locally |
| `ALLOW_INDEXING` | Vercel, Production only | `true` from launch day. See section 11.4 |
| `NEXT_PUBLIC_GA_ID` | Vercel, Production only | Google Analytics 4 measurement ID. Optional |
| `GOOGLE_SITE_VERIFICATION` | Vercel, Production only | Search Console verification tag. Optional |
| `LOCAL_ADMIN_EMAIL`, `LOCAL_ADMIN_USERNAME`, `LOCAL_ADMIN_NAME`, `LOCAL_ADMIN_PASSWORD` | `.env.local` only, never Vercel | Optional. An account for the local database (section 15.6) |

The Neon integration adds other variables too, such as the `PG*` set. The site does not use them.
`LOCAL_DATABASE_URL` and `LOCAL_DATABASE_TOKEN` are set by `npm run dev` itself when it starts the
local database (section 15.6). They are never written in a file.
`.env.example` lists the names above with a comment each and no values.

## 14. Open decisions

These are Evans's to settle, mostly with the client. None of them blocks the start of the build.

| # | Decision | Default until decided | Needed by |
| - | - | - | - |
| D1 | KENDSA's contact details and page content, and its approval of the colours in section 10.2. The name and logo arrived on 1 December 2026, and most of the page content on 3 December 2026 (`docs/CONTENT_BRIEF.md`). The brief's section 11 lists what is still open | `[[TODO: ...]]` placeholders, and the colours taken from the logo | Design review for the colours; launch for the content |
| D2 | Typefaces | Inter for text and, from version 1.5, Plus Jakarta Sans for headings | Design review |
| D3 | Whether the header stays fixed while scrolling | It scrolls away | Design review |
| D4 | Whether Google Analytics needs a consent notice. Kenya's Data Protection Act, 2019 applies to visitor data, so check before switching analytics on | Analytics off until decided | Launch |
| D5 | Which accounts hold the project on Vercel, Neon, Cloudinary and Google until handover. A dedicated project email address makes handover simple | Evans's accounts | Phase 1 |
| D6 | How many services the home grid shows. The reference shows eight | The first eight in `services` | Design review |
| D7 | The domain name | The Vercel address | Launch |
| D8 | Whether to go live earlier than planned. The call for abstracts in section 7.2 closes on 30 January 2027, 15 days after the agreed go-live date | Go live on 15 January 2027 as agreed | Design review |
| D9 | The association's name. Its logo and posters use one name and its payment accounts another (section 7.1). **Decided on 1 December 2026:** the name on the logo and posters | The name on the logo and posters | Decided |

## 15. Admin dashboard

Added on 1 December 2026 at Evans's request. The proposal lists it as an optional extra (section
3.2), so it is outside the signed scope and is agreed with the client separately.

### 15.1 What it does

Officers sign in at `/admin` and change everything the public site shows:

- Notices: add, edit, publish, take down, and delete one that is not published
- Downloads: add, edit, publish, take down and delete documents, and add, rename and order their categories
- Page content: the wording, links and image IDs of Home, About Us, Services, Contact Us, the footer and each page's title, introduction and description
- Their own password

Not included: public sign-up, roles (every officer can change everything), uploading files from the
dashboard (an officer pastes a Cloudinary link or public ID, section 9), a rich-text editor (long
text is Markdown), and a history of changes beyond who saved last and when.

### 15.2 Routes

| Route | Shows |
| - | - |
| `/admin/login` | The sign-in form |
| `/admin` | Overview: counts, and which page content is still the built-in draft |
| `/admin/notices`, `/admin/notices/new`, `/admin/notices/[id]` | The list of all notices, and the form for one |
| `/admin/downloads`, `/admin/downloads/new`, `/admin/downloads/[id]` | Categories and documents, and the form for one document |
| `/admin/content`, `/admin/content/[key]` | The six content documents, and the form for one |
| `/admin/account` | Change password |

Every admin page is marked noindex and is left out of the sitemap. The dashboard needs JavaScript.
While one of its pages is fetched it shows the outline of a heading and a list at once, under its
bar and menu. A form's button shows a turning mark while the form is being sent, and cannot be
pressed twice. A list with nothing in it shows a state card that says what to do first.
It uses the site's design tokens and works at 360px, in both themes, and by keyboard.

### 15.3 Sign-in

- An account is an email address, a name, an optional username and a password, in the `admin_users` table. There is no sign-up page. Evans creates an account with `npm run admin:create`, which asks for the password without showing it
- An officer signs in with the email address or the username, in any capitals. A username is 3 to 30 lower-case letters, numbers, dots, hyphens and underscores, and never holds an `@`, so it cannot be mistaken for an email address
- A password is at least 12 characters. It is stored as a salted scrypt hash, never as text
- Signing in creates a random session token. The browser holds it in a cookie that scripts cannot read, that is sent only over HTTPS on the live site, and that is sent only to `/admin`. The database holds a SHA-256 hash of the token, so a copy of the database cannot be used to sign in. A session ends after 7 days, at sign-out, or when the password changes
- After 5 failed attempts for one account, or 20 from one network address, in 15 minutes, sign-in is refused for the rest of that time. Attempts by email address and by username count against the same account. The message never says whether an account exists
- Every admin page and every Server Action checks the session itself, on the server, before it reads or changes anything. A layout check alone is not relied on
- In front of that, `src/proxy.ts` answers any request to `/admin` that carries no session cookie with a redirect to the sign-in page, before a page starts to render. It only looks at whether the cookie is there, so it is a convenience and not the protection
- No auth library or outside service is used. The session code follows the bundled Next.js authentication guide

### 15.4 Page content in the database

- The `site_content` table holds up to six documents as JSON: `site`, `pages`, `home`, `about`, `services` and `footer`. Each has the shape given in section 7
- The files in `src/content/` are the built-in version of each document. A document that has never been saved in the dashboard comes from its file, so the site still builds and runs with no database
- `src/content/schema.ts` describes every field: its label, its length limit and whether it is required. The dashboard's forms are drawn from it, and the server checks every save against it. A link must be a site path, an `https` or `http` address, or a `mailto:` or `tel:` link
- A stored document is checked again when it is read. One that no longer fits the schema is ignored, with a warning in the server log, and its built-in version is used
- The navigation and the footer's first list are worked out from the documents, as before

### 15.5 Refreshing the site

Saving in the dashboard marks the cached data as out of date (`updateTag`), so the change shows on
the public site at once. The timed refresh in section 8.4 stays as a fallback for changes made in the
Neon console.

### 15.6 Local database

When `DATABASE_URL` is not set, `npm run dev` starts a local Postgres (PGlite) that keeps its data
in the gitignored `.data/` folder, applies the migrations, loads the sample rows the first time, and
points the site at it. It listens on this machine only and needs a token made at start-up. The
end-to-end tests run against a fresh copy. `npm run build` on its own, as in CI, still uses the
sample data in memory and has no dashboard to sign in to.

Only one process may open the local database at a time, because two can damage it. A lock file
beside the data folder, `.data/pglite.lock`, names the process that has it open. A second
`npm run dev` stops with a message instead of opening the folder again. A lock left by a process
that has ended is ignored.

For convenience on a developer's machine, `npm run dev` makes one account in the local database
when `LOCAL_ADMIN_EMAIL` and `LOCAL_ADMIN_PASSWORD` are set in `.env.local`. This is the only way to
make an account whose password is shorter than 12 characters, and it cannot reach the real database:
it runs only when no `DATABASE_URL` is set. Never give such a sign-in to an account on the real
database.

### 15.7 Tables

Migration `003_admin.sql` adds `admin_users`, `admin_sessions`, `admin_login_attempts` and
`site_content`. Migration `004_admin_usernames.sql` adds the optional `username` to `admin_users`.
