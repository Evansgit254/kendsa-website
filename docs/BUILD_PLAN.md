# Build plan

The order of work for the client website. `docs/PROJECT_SPEC.md` says what to build and `CLAUDE.md`
holds the standing rules.

Each phase lists the spec sections to read, the tasks, the checks, and a **Stop and report** line.
Tasks marked **Evans** need a person, because they involve accounts, sign-ins, keys or the client.
Everything else is for Claude Code.

## How to run this plan

For Evans.

1. Unzip `kendsa-website.zip`. The `kendsa-website` folder it creates is the project folder. It holds `CLAUDE.md` and a `docs` folder with the spec, this plan, the logo and the client's posters.
2. Open the project folder in VS Code and start Claude Code there.
3. Paste the kick-off prompt. Read the answer before any code is written.
4. For each phase, start a new Claude Code conversation and paste the phase prompt. A new conversation per phase keeps the instructions and the phase in focus.
5. At every **Stop and report**, look at the site yourself, on your machine or on the Vercel link, before going on.

**Kick-off prompt**

> Read CLAUDE.md, docs/PROJECT_SPEC.md and docs/BUILD_PLAN.md in full. Do not write any code yet. Tell me in your own words what we are building and what we are not building. List anything that is unclear, contradictory or missing. Then say what you need from me before Phase 1.

**Phase prompt**

> Do Phase N of docs/BUILD_PLAN.md and nothing beyond it. Read the spec sections the phase lists before you write code. Tick tasks off in the plan as you finish them, run the checks, commit, and stop at "Stop and report" with what you built, how I can view it, and what you need from me.

**Change prompt**, for use after a client review

> The client asked for these changes: (list them). Check each one against docs/PROJECT_SPEC.md and tell me which are inside the agreed scope and which are not. Do not change anything yet.

**Friday update prompt**

> From the progress log in docs/BUILD_PLAN.md, draft a short progress update for the client: what was done this week, what comes next week, and anything we need from them. Plain language, no technical terms.

## Client milestones

| Date | Milestone | Reached at the end of |
| - | - | - |
| Fri 11 Dec 2026 | Design approved | Phase 3 |
| Thu 24 Dec 2026 | Staging site ready for review | Phase 7 |
| 25 Dec 2026 to 3 Jan 2027 | Holiday break | |
| Fri 8 Jan 2027 | Testing complete and client approval | Phase 8 |
| Fri 15 Jan 2027 | Website goes live | Phase 9 |
| Mon 15 Mar 2027 | Free support ends; handover | Phase 10 |

The build can run ahead of these dates. The dates are the latest the client should see each stage.

---

## Phase 0: Before any code

All **Evans**. None of this blocks Phase 1 except the first two items.

- [x] Node.js (current LTS) and Git are installed. `node -v` shows 20.9 or newer
- [x] A GitHub account is ready. Optional: the GitHub CLI is installed and signed in with `gh auth login`
- [ ] Decide which accounts will hold the project until handover (spec section 14, D5)
- [ ] Take the reference screenshots listed in Appendix B and save them in `docs/reference/`
- [ ] Start collecting the content in Appendix A from the client

---

## Phase 1: Project set-up and GitHub

Spec sections: 4, 11.4, 13. Also the Stack, Commands and Layout parts of `CLAUDE.md`.

- [x] Scaffold with `npx create-next-app@latest`, choosing TypeScript, Tailwind CSS, ESLint, the App Router, a `src/` directory, the import alias `@/*` and npm. Say no to the React Compiler. The folder already holds `CLAUDE.md` and `docs/`. If the tool refuses a folder that is not empty, scaffold into a temporary sub-folder, move everything up one level including dotfiles, and delete the sub-folder
- [x] Keep this project's `CLAUDE.md`. Keep the `AGENTS.md` that the scaffold writes. Add a first line to `CLAUDE.md` containing only `@AGENTS.md`, so the Next.js docs rule loads in every session. If the scaffold wrote its own `CLAUDE.md`, discard that one
- [x] Read the index of `node_modules/next/dist/docs/`. Record the installed versions of Next.js, React and Tailwind under "Decisions made"
- [x] Add Prettier with Tailwind class sorting, Vitest, Playwright and `@axe-core/playwright`
- [x] Add the npm scripts named in `CLAUDE.md`. `check` runs lint, typecheck, unit tests and build, in that order. `db:migrate` and `db:seed` wait for Phase 4 (see "Decisions made")
- [x] Create `.env.example` with every name in spec section 13, a comment for each and no values
- [x] Make `.gitignore` cover `.env*` except `.env.example`, and `docs/reference/`
- [x] Create the folders in the Layout part of `CLAUDE.md`
- [x] Create the content files in `src/content/` with the shapes in spec section 7. Fill in what is known so far and use `[[TODO: ...]]` placeholders for the rest. Write `scripts/content-check`
- [x] Add the indexing switch from spec section 11.4, so the first deployment is already hidden from search engines
- [x] Write `README.md`: what the project is, how to run it, where the docs are
- [x] Add `.github/workflows/ci.yml`: on every push and pull request, install, then run `npm run check`
- [x] Run `git init` and make the first commit
- [x] **Evans:** create a private GitHub repository named for the client, for example `kendsa-website`, and push `main`. Either create it on github.com and give Claude the address, or approve `gh repo create <name> --private --source=. --remote=origin --push`. Done 1 Dec 2026. The repository is public, which Evans approved (see "Decisions made")
- [x] **Evans:** in Vercel, create a project by importing the GitHub repository. Use a Pro team for the client's live site, because Vercel's Hobby plan is for personal, non-commercial use. Done 5 Dec 2026, in Evans's own team, which is on the Hobby plan. The project has to be on a Pro team before the client's site goes live (spec section 14, D5)

Checks:

- `npm run check` passes locally and the CI run on GitHub is green
- The Vercel address shows the starter page
- `/robots.txt` on the Vercel address disallows everything

**Stop and report.**

---

## Phase 2: Design system and site shell

Spec sections: 5, 6.9, 10.

- [x] Study the screenshots in `docs/reference/` for spacing and proportions. Settle every *check screenshots* note in the spec sections for this phase and record what you found under "Decisions made". If the folder is empty, tell Evans and build from the written description
- [x] Put the colour tokens for both themes in `src/app/globals.css` and map them into Tailwind
- [x] Copy `docs/kendsa-logo.png` to `public/brand/logo.png`. From it, generate the sizes the header and footer need, the favicon and the app icons (spec section 9.2)
- [x] Load the typeface through `next/font` and set the type scale and spacing
- [x] Build the interface components in spec section 10.4, including the image component with placeholder images
- [x] Build the shell: skip link, top bar, main header with logo, search form and navigation, mobile menu, quick-links row, breadcrumbs and footer
- [x] Build dark mode: the switch, remembering the choice, and no flash on load
- [x] Create every route in spec section 4 as a page with only its page header, so the navigation can be followed end to end. The two notice routes, `/news/page/[page]` and `/news/[slug]`, arrive with their data in Phase 4
- [x] Build `/styleguide`
- [x] Unit tests for the navigation helpers
- [x] End-to-end tests: the menu and submenus by mouse and by keyboard, the mobile menu at 390px, the theme switch, and axe on `/styleguide` in both themes

Checks:

- Tab through the header at 1280px and at 390px. Every control can be reached, opened and closed
- No sideways scrolling at 360px on any route
- `npm run check` and `npm run test:e2e` pass

**Stop and report.** Evans compares the shell with the screenshots in `docs/reference/` and notes any layout differences to fix.

---

## Phase 3: Home and Services, then the design review

Spec sections: 6.1, 6.3, 7, 8.5.

- [ ] Study the home page screenshots in `docs/reference/` and settle the *check screenshots* notes in spec section 6.1. Not done: the folder is empty, so the page was built from the written description
- [x] Create `src/lib/data/` with the functions in spec section 8.3, returning sample data only for now (spec section 8.5)
- [x] Build the nine home page sections, one component each, in the order of spec section 6.1
- [x] Build the Services page
- [x] Put the content recorded in spec sections 7.1 and 7.2, and anything else Evans has supplied, into `src/content/`. Leave `[[TODO: ...]]` placeholders for the rest
- [x] Save Playwright screenshots of Home and Services at 390px and 1440px, in both themes, to a gitignored folder for Evans to review. `node scripts/screenshots.mjs` writes them to `screenshots/`
- [x] End-to-end tests: all nine sections render, each service card lands on its block on the Services page, and axe passes on both pages in both themes

Checks:

- Sections that are hidden when their content is empty do hide, and leave no gap
- The hero photo is the only image loaded with priority
- `npm run check` and `npm run test:e2e` pass

**Stop and report: design review.**

- [ ] **Evans:** show the client Home, Services and `/styleguide` on the Vercel address, on a phone and a computer. Settle decisions D2, D3 and D6 in spec section 14, and get the client's answer on the colours in spec section 10.2
- [ ] Apply the client's changes. Up to two rounds are included. Record each round in the progress log
- [ ] **Evans:** get the client's approval in writing, by Fri 11 Dec 2026

---

## Phase 4: Database, News & Notices and Downloads

Spec sections: 6.4, 6.5, 8, 9.3.

- [x] **Evans:** add a Neon database to the Vercel project from the Vercel Marketplace. Choose the free plan. Choose the region on offer that is nearest to Kenya, and set the Vercel project's function region to the same place. Switch off the optional extras, Auth and Realtime, because the site does not use them. Done 5 Dec 2026: `kendsa-website-db`, free plan, Frankfurt, both extras off, connected to Production and Preview. Evans set the project's function region to Frankfurt the same day and redeployed
- [x] **Evans:** run `vercel link`, then `vercel env pull .env.local`. If a variable is stored as Sensitive it cannot be pulled, so copy the two connection strings from the Neon console into `.env.local` by hand. Done 5 Dec 2026 by hand: the variables are Sensitive, and only the direct string, `DATABASE_URL_UNPOOLED`, went into `.env.local`
- [x] Write `db/migrations/001_init.sql` from spec section 8.2, with both triggers
- [x] Write the migration runner and `db/seed.sql`, and wire up `db:migrate` and `db:seed`
- [x] Write `db/migrations/002_conference_notices.sql`, which adds the two conference notices in spec section 7.2 as published rows
- [x] Replace the sample-only data functions with real queries. Keep the sample fallback and the production guard from spec section 8.5. The queries have run against PGlite in the unit tests, not yet against Neon
- [x] Apply the caching in spec section 8.4 and record the approach under "Decisions made"
- [x] Build `/news`, `/news/page/[page]` and `/news/[slug]`
- [x] Switch the home page's latest notices to the database
- [x] Build `/downloads`
- [x] Unit tests: excerpt, date format, pagination arithmetic and the mapping of rows to types
- [x] End-to-end tests: from the listing to a notice and back, pagination, an unknown slug, and documents grouped by category
- [ ] **Evans:** say when to run `npm run db:migrate` and `npm run db:seed` against the database

Checks:

- A row added in the Neon console appears on the site within 10 minutes, with no deployment
- A row with `is_published` false never appears, and neither does a notice dated in the future
- Without `DATABASE_URL`, the site builds and shows sample data. On a production deployment without it, the build fails
- `npm run check` and `npm run test:e2e` pass

**Stop and report.**

---

## Phase 5: About Us, Contact Us and Search

Spec sections: 6.2, 6.6, 6.7, 6.8.

- [x] Build the About Us page
- [x] Build the Contact Us page
- [x] Build the search index for pages and services, and the search queries for notices and documents
- [x] Build `/search`
- [x] Build the not-found and error pages
- [x] Unit tests for the query clean-up and the page index
- [x] End-to-end tests: a search that finds a page, a notice and a document; a search that finds nothing; a one-character query; the not-found page

Checks:

- The header search works with JavaScript switched off
- A query containing quotes, percent signs or SQL keywords returns results or nothing, and never an error
- `npm run check` and `npm run test:e2e` pass

**Stop and report.**

---

## Phase 6: Search engines, analytics, accessibility and performance

Spec sections: 11, 12.

- [x] Page titles, descriptions, canonical URLs and share images (spec section 11.1)
- [x] Structured data (spec section 11.2)
- [x] Sitemap, and a final check of the indexing switch (spec sections 11.3 and 11.4)
- [x] Analytics loading rule and the Search Console verification tag (spec section 11.5)
- [x] Response headers (spec section 12.4)
- [x] Run axe on every route in both themes and fix every serious or critical issue
- [ ] Run Lighthouse on Home, the News listing and one notice, and fix what keeps a score under target. Run on this machine on 1 Dec 2026: Performance, Accessibility and Best Practices meet their targets on all three pages. SEO does not yet: see the progress log. Run it again on the Vercel address, and once more after launch
- [x] Run `npm audit` and resolve high and critical issues

Checks:

- Every target in spec sections 12.1 and 12.2 is met. Record the Lighthouse scores in the progress log
- Viewing the page source of a notice shows its own title, description and share image
- `npm run check` and `npm run test:e2e` pass

**Stop and report.**

---

## Phase 7: Staging ready for the client

Spec sections: 9, 13. Target: Thu 24 Dec 2026.

- [x] **Evans:** create the Cloudinary account and add `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` to Vercel and to `.env.local`. Done 5 Dec 2026, with an account of Evans's own, `da6qvj8c`
- [x] **Evans:** upload the client's photos to Cloudinary and give Claude their public IDs. Four arrived on 5 Dec 2026: `DSC01918`, `DSC02069`, `DSC03464` and `DSC03461`. Photos for the timeline can follow
- [x] **Evans:** upload the two posters in `docs/client-material/` to Cloudinary and set each as the attachment of its notice, in the Neon console. Evans uploaded them on 5 Dec 2026, as `conference-theme-poster` and `call-for-abstracts-poster`, and on his word Claude set them on the two notices
- [ ] **Evans:** if documents will be served from Cloudinary, switch on "Allow delivery of PDF and ZIP files" in its Security settings (spec section 9.3)
- [ ] Replace placeholder images with the Cloudinary public IDs, and write `alt` text for each with Evans. The three home page photos went in on 5 Dec 2026. Their `alt` text is a draft for Evans to check, and the map picture stays a placeholder until the client gives an address
- [ ] Check the logo, the favicon and the share image on the Vercel address, with the device set to light and then to dark
- [x] Walk through every page at 360px, 768px and 1280px in both themes and fix what is off. Done on this machine with sample data and placeholder images. Walk through again once the client's photos and text are in
- [ ] **Evans:** send the client the Vercel address for review

Checks:

- No image request goes to the default Next.js optimiser for a Cloudinary photo
- A PDF link on the Downloads page opens
- `npm run check` and `npm run test:e2e` pass

**Stop and report.**

---

## Phase 8: Final content and testing

Spec sections: 7, 12.3. Dates: 4 to 8 Jan 2027.

- [ ] Replace every remaining placeholder in `src/content/` with the client's final text
- [ ] **Evans:** enter the client's other notices and its documents in the database. The two conference notices in spec section 7.2 went in during Phase 4
- [ ] `npm run content:check` passes
- [ ] Proofread every page against the text the client supplied
- [ ] **Evans:** test by hand on an Android phone and an iPhone, and in Chrome, Edge, Firefox and Safari
- [x] Click every link in the header, footer and pages. Check every phone and email link. An end-to-end test now follows every link on the site and checks each phone and email link. Links to other sites are checked for form only, so open those by hand
- [ ] **Evans:** client review. One round of fixes is included
- [ ] **Evans:** get the client's approval in writing, by Fri 8 Jan 2027

**Stop and report.**

---

## Phase 9: Launch and handover

Spec sections: 8.6, 11.4, 11.5, 14. Go-live: Fri 15 Jan 2027.

Before the switch:

- [ ] `npm run content:check` passes and no sample rows are left in the database
- [ ] Decisions D4 and D7 in spec section 14 are settled
- [ ] **Evans:** add the domain to the Vercel project and set the DNS records Vercel asks for at the domain registrar. Wait until the certificate is issued and the site loads over HTTPS on the domain

The switch:

- [ ] **Evans:** on the Production environment in Vercel, set `NEXT_PUBLIC_SITE_URL` to the final address and `ALLOW_INDEXING` to `true`, then redeploy
- [ ] Check `/robots.txt` and `/sitemap.xml` on the live domain
- [ ] **Evans:** verify the domain in Google Search Console and submit the sitemap
- [ ] **Evans:** if analytics is going ahead, create the Google Analytics 4 property, set `NEXT_PUBLIC_GA_ID` and confirm visits are recorded
- [ ] Check a share preview of the home page and of one notice

Handover:

- [ ] Write `docs/CLIENT_GUIDE.md`: how to add, edit and take down a notice and a document, how to replace a photo, and who to contact. Use screenshots of the client's own Neon and Cloudinary screens. A draft is written, without screenshots and untested on the real screens. It says so at its top, and lists what to check before it goes to the client
- [ ] **Evans:** hold the training session with the client and give them the guide as a PDF
- [ ] Update `README.md` with the live address and how deployments work
- [ ] Tag the release `v1.0.0`. From here on, every change goes through a branch and a pull request

**Stop and report.**

---

## Phase 10: Support

Until Mon 15 Mar 2027.

For each request from the client:

1. Check it against spec section 3. If it is outside the scope, tell Evans before doing anything
2. Make a branch, make the change and open a pull request. Vercel builds a preview for it
3. **Evans** reviews the preview and merges

At the end of the support period:

- [ ] Update the docs and the client guide so they match the site as it stands
- [ ] **Evans:** transfer the repository and the accounts to the client. This is done by Evans, on his instruction, and not before

---

## Appendix A: Content to collect from the client

For Evans. Tick each item as it arrives and pass it to Claude.

Identity and brand:

- [x] Full name and short name. Received 1 Dec 2026: Kenya Nutrition and Dietetics Students Association (KENDSA)
- [x] Logo. Received 1 Dec 2026 as a PDF. The web version is `docs/kendsa-logo.png`
- [x] Confirmation of the name. Confirmed by Evans on 1 Dec 2026: Kenya Nutrition and Dietetics Students Association (KENDSA), as on the logo and posters. The payment accounts on one poster say Association of Nutrition and Dietetics Students of Kenya; the site does not use that name
- [ ] The original logo artwork, if the client has it. The centre of the PDF version is a small bitmap
- [ ] Approval of the colours taken from the logo (spec section 10.2), or the client's own brand colours
- [x] Tagline and a one-sentence description. Received 3 Dec 2026, in the two presentations (content brief, section 1)
- [ ] Domain name wanted, or access to an existing one

Contact:

- [x] Email address and one phone number. Received 1 Dec 2026, on the conference poster
- [ ] Postal address, and a second phone number if there is one. There is no physical address: Evans confirmed on 5 Dec 2026 that KENDSA has no physical office (brief, question 2)
- [ ] Google Maps link for the office
- [ ] Opening hours, if they want them shown
- [x] Instagram handle, `@KENDSA`. Received 1 Dec 2026, in the conference announcement. The presentations give other handles, so no profile is linked until the client sends each link
- [ ] Any other social media accounts. Handles for TikTok, X and LinkedIn arrived on 3 Dec 2026, but the sources disagree. The link to each profile is still needed

Home page:

- [x] Hero headline and introduction. Received 3 Dec 2026. The labels of the two buttons are drafts
- [x] The image band's two-line tagline. Received 3 Dec 2026: the tagline, split in two
- [x] Hero photo, image band photo and the values photo. Five photo albums arrived on 3 Dec 2026. Evans chose and uploaded three on 5 Dec 2026, and said the same day that the client permits them to be published (brief, question 14). Still open: whether a photographer is to be credited
- [x] The highlight callout: heading, one line of text and where its button goes. From the call for abstracts, received 1 Dec 2026 (spec section 7.2)
- [x] Three trust cards. Received 3 Dec 2026
- [ ] Up to three featured links. The brief drafts three from the client's facts. They need the client's approval
- [x] The values. Received 3 Dec 2026: the vision as the caption, and the four points of the mission as four cards with a heading each and no line of text

Services:

- [ ] Up to eight services, each with a title, a one-line summary, a description and a link if there is one. The facts for eight entries arrived on 3 Dec 2026. Their summaries and descriptions are drafts, and the menu label "What We Do" is still to be confirmed

About Us:

- [x] Who they are and their history. Received 3 Dec 2026: an introduction, why the association exists, and a timeline of twelve events
- [ ] Their mandate, if they want one shown. None was sent
- [x] Vision and mission. Received 3 Dec 2026. No goal was sent
- [ ] Core values. None were sent
- [x] The leadership structure: six roles and what each does. Received 3 Dec 2026
- [ ] Leadership: names and photos, if they want them shown. Asked in the brief, question 5
- [x] Standing committees and partners. Received 3 Dec 2026. The client is to confirm that both lists are current

News and downloads:

- [x] Two notices: the 2027 conference theme and the call for abstracts. Posters and announcement texts received 1 Dec 2026 (spec section 7.2)
- [ ] At least one more notice, with its date, so the home page can show three
- [ ] Documents and forms for the Downloads page, and the headings to group them under

All of the material that arrived on 3 Dec 2026 is mapped onto the content files in `docs/CONTENT_BRIEF.md`: five photo albums, the themes of the first three conferences, and two presentations.

---

## Appendix B: Reference screenshots

For Evans. Save these in `docs/reference/`. They are for studying layout and are never committed or published.

- [ ] Home page, full length, at desktop width and at phone width
- [ ] Home page in dark mode at desktop width
- [ ] Header with one submenu open
- [ ] Mobile menu open
- [ ] About, News listing, one notice, Downloads and Contact pages at desktop width
- [ ] Footer at desktop width and at phone width

---

## Decisions made

Claude adds a dated line here whenever it settles something the spec left open.

- 2026-12-01: Colour tokens taken from the logo. The accent `#11a24a` is the green of its ring and the light-theme primary `#026b09` is the green of its map. Contrast was checked by calculation. Waiting for the client's approval at the design review.
- 2026-12-01: The GitHub repository is https://github.com/Evansgit254/kendsa-website, under Evans's own account (D5, GitHub part). It was empty at kick-off. Evans approved it being public during development, which publishes the docs and the client's posters with the code.
- 2026-12-01: The production guard in spec section 8.5 is added in Phase 4, when the database is connected. Until then `main` deploys to Vercel's Production environment with sample data, so the site for the Phase 3 design review still builds.
- 2026-12-01: Each inner page's title, one-line introduction and description live in a new `src/content/pages.ts`, because the shapes in spec section 7 have no place for them. Phase 1 adds it and updates spec section 7 in the same commit.
- 2026-12-01: Phase 1 adds every npm script except `db:migrate` and `db:seed`. Phase 4 adds those with the runner they call.
- 2026-12-01: The footer's Instagram icon is Instagram's own glyph as one inline SVG, because interface icon sets no longer carry brand logos.
- 2026-12-01: The footer button gets its own style. The light-theme primary on the footer background is 2.98 to 1 and nearly disappears. Every text pairing in spec section 10.2 was rechecked and passes.
- 2026-12-01: A submenu link to a section of a page is hidden when that section has no content, such as History when `about` has no history.
- 2026-12-01: Notice pages are built in Phase 4, so at the Phase 3 design review the notice links open placeholder pages. Evans tells the client that only Home and Services are under review.
- 2026-12-01: Before installing `next-cloudinary` in Phase 2, check that it supports the installed Next.js version. If it does not, ask Evans.
- 2026-12-01: The client's spellings in the conference sub-themes, such as "Personalized" and "Mobilization", are kept as supplied, because they are official titles.
- 2026-12-01: Installed versions: Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3, TypeScript 5.9.3, Vitest 5.1.2 and Playwright 1.65.1. Tailwind runs through the `@tailwindcss/turbopack` loader that the scaffold set up, with no PostCSS config.
- 2026-12-01: Cache Components and Partial Prefetching are on, as the scaffold's recommended defaults set them. This is the caching approach the installed Next.js recommends (spec section 8.4): cached data is marked with `use cache` and given a `cacheLife`. Phase 4 sets the lifetimes. From Phase 2 on, a Server Component that reads the current time or request data needs a cache directive or a Suspense boundary, so read `01-app/01-getting-started/08-caching.md` in the bundled docs before building the shell.
- 2026-12-01: Node 22 is set in `package.json` and in CI, to match Evans's machine, and Vercel follows `package.json`. Node 22 reaches end of life on 30 April 2027, so move to the next LTS before handover.
- 2026-12-01: `npm run lint` also checks formatting with Prettier. `npm run typecheck` runs `next typegen` first, because the scaffold's layout uses generated route types that a clean checkout does not have.
- 2026-12-01: End-to-end tests run against a production build on port 3100 with `ALLOW_INDEXING` empty, so they do not collide with the dev server or depend on `.env.local`.
- 2026-12-01: `content:check` counts placeholder images as well as `[[TODO: ...]]` text (spec section 7.3).
- 2026-12-01: Sections the client may not want, such as the featured links, functions and leadership, start with placeholders so that they show at the design review. Set them to `null` or delete them when the client says no.
- 2026-12-01: Claude wrote the interface labels in `ui.ts` and the introductions and descriptions of the News, Downloads, Contact and Search pages in `pages.ts`. They say nothing about the client beyond its name. The client checks them at the staging review.
- 2026-12-01: Without `NEXT_PUBLIC_SITE_URL`, the site address falls back to Vercel's production address and then to localhost, so the variable need not be set on Vercel until launch.
- 2026-12-01: When indexing is on, `robots.txt` allows everything. `/search` and `/styleguide` are kept out by their own noindex instruction, which a crawler can only read if it may fetch the page. Phase 6 adds the sitemap line.
- 2026-12-01: The scaffold's starter page and its images in `public/` stay until Phase 2 replaces them.
- 2026-12-01: Phase 2 was built from the spec's written description, because `docs/reference/` is empty. Every *check screenshots* note in spec sections 5 and 10 is therefore still open: the quick-links row shows at every width, and the footer has four columns from 1024px. Evans compares with the reference site and says what to change.
- 2026-12-01: The header has two rows from 1024px, the logo with the search field and then the navigation, because one row cannot hold all three at that width. The top bar is dark in both themes, like the footer.
- 2026-12-01: One token was added to spec section 10.2: `--color-focus`, for the focus ring. Tailwind's own colour palette is switched off, so components can only use the project's tokens.
- 2026-12-01: Icons come from `lucide-react`. The Instagram glyph is drawn in the same line style, because the set no longer carries brand logos. A social platform without a glyph shows its name as text.
- 2026-12-01: `next-cloudinary` 7.1.1 supports Next.js 16 and its image component is already a Client Component, so the site's image wrapper stays a Server Component.
- 2026-12-01: The logo sizes, favicon and app icons are made by `scripts/make-icons.mjs` from `docs/kendsa-logo.png`, using `sharp`. The iPhone icon puts the logo on white, because iOS paints clear areas black.
- 2026-12-01: Markdown is rendered with `react-markdown` and `remark-gfm`, without raw HTML or images. A top-level heading in a body becomes an H2.
- 2026-12-01: The theme switch keeps no state of its own: both labels and icons are in the page and the stylesheet shows the right one, so it is correct from the first paint.
- 2026-12-01: The hero is a split layout, with the photo beside the text from 1024px, as the spec's description suggests. Not checked against the reference site.
- 2026-12-01: The services grid has four columns for four, seven or eight services, three for three, five or six, and two for one or two, so that no card is left alone on a row.
- 2026-12-01: A notice's `previous` neighbour is the one published before it and `next` the one after. The links are labelled "Older notice" and "Newer notice" so that the direction is clear.
- 2026-12-01: On the Services page the jump menu below 1024px is a `details` element, closed until wanted, and works without JavaScript.
- 2026-12-01: The logo is not preloaded. Only the hero photo is, as spec section 9.1 asks.
- 2026-12-01: Caching (spec section 8.4): Cache Components, with every data function marked `use cache` and given the `content` lifetime in `next.config.ts`: 5 minutes in the browser, refreshed in the background at most every 10 minutes, kept for 30 days. Search is not cached.
- 2026-12-01: Notice pages and list pages set `ensureStatic = 'navigation'`. A page that was not built ahead is built whole on its first visit and then cached, and an unknown, unpublished or future-dated address returns a real 404 status instead of a 200 with a not-found message.
- 2026-12-01: The guard against sample data on a live site now keys on `ALLOW_INDEXING` being `true`, not on Vercel's Production environment. This replaces the earlier decision to add it once the database was connected. Until launch, Vercel's Production environment is the staging site, and the Neon database can only be added after the Vercel project exists, so a guard on the environment would fail the first deployment. Spec section 8.5 is updated.
- 2026-12-01: `notices.slug` gained a default of empty and a check that it is lowercase letters, numbers and hyphens. The default lets a row be added in the Neon console with no slug. The check refuses a hand-typed slug that would make a bad address. Spec section 8.2 is updated.
- 2026-12-01: The SQL is tested against PGlite, a Postgres that runs inside the test process (a dev dependency), because no database is connected yet. The tests apply both migrations and the seed file, and check that every query gives the same answer as the sample data.
- 2026-12-01: `db/seed.sql` is made from `db/sample-data.ts` by `scripts/make-seed.mjs`. `npm run db:seed` refuses to run without `-- --yes`, and both database scripts print the database's host name, never the connection string.
- 2026-12-01: A notice's image attachment is shown with a starting shape of 3 by 4, a portrait poster, and takes its own proportions once loaded, because the database does not hold image sizes. A Cloudinary address is asked for a compressed copy no wider than 1400px.
- 2026-12-01: The root layout wraps the whole document in a Suspense boundary. Pages built ahead of time are unaffected. The search page, which is worked out on each request, is then sent complete in one piece instead of streamed, which is what makes search work with JavaScript switched off. The page sets `instant = false` and waits for the request with `connection()`.
- 2026-12-01: The navigation marks the current page, which means reading the address, and Next.js delivers anything that does so a moment after the rest of the page. So the first HTML holds the same navigation without a current page, and the marked version takes its place. This keeps the header from jumping as it loads and keeps the links working without JavaScript. Submenus still need JavaScript to open; every page is also linked from the quick-links row and the footer.
- 2026-12-01: On the Contact page, a block with no content is left out. Until the client sends its Google Maps link, the placeholder shows as text under the map image instead of a broken link. Whether the client has an office at all is still an open question.
- 2026-12-01: The headings of the About Us parts that the content shapes do not name (Functions, Vision, Mission, Goal, Core values, Leadership) are interface labels in `ui.ts`.
- 2026-12-01: The error page uses the `retry` prop, which this Next.js version provides in place of `reset`.
- 2026-12-01: Every page builds its metadata with `pageMetadata()` in `src/lib/seo.ts`, which names the default share image. A page that sets its own share preview fields loses the ones inherited from the layout, the image included, so they cannot be left to the layout.
- 2026-12-01: Text that is still a placeholder is left out of descriptions, share previews and structured data. A missing description is better than one that reads "[[TODO: ...]]" in a search result or a shared link.
- 2026-12-01: Share images are drawn with `next/og` in its default typeface. The three colours they use are repeated in `src/lib/share-image.tsx`, because the stylesheet's tokens cannot be read there.
- 2026-12-01: Google Analytics uses `GoogleAnalytics` from `@next/third-parties`, as the bundled docs recommend, and is rendered only when `NEXT_PUBLIC_GA_ID` is set and `ALLOW_INDEXING` is `true`. The consent question (D4) is still open, so no ID is set anywhere.
- 2026-12-01: A Cloudinary photo shows as a plain block of the same shape while `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is not set, with one warning on the server, so a public ID entered before Cloudinary is set up cannot break a page.
- 2026-12-01: The parts of Phases 7 to 9 that need no account were done ahead: the walk-through at three widths, the link-following test, and a draft of the client guide. Everything else in those phases waits for Evans or the client, and is listed below.
- 2026-12-01: Evans confirmed the association's name (spec section 14, D9): Kenya Nutrition and Dietetics Students Association, short name KENDSA, as on the logo and posters. The site already used it, so no code or content changed.
- 2026-12-01: Evans asked Claude to draft the missing wording from what is public about KENDSA, to be replaced as the client sends its own. All 79 text placeholders became drafts, each wrapped in `draft()` so that `npm run content:check` still lists it and fails until the client approves or replaces it (spec section 7.3). The drafts rest on the client's posters and on these public sources: Egerton University's page for the 2nd conference, Kenyatta University's news item on the 3rd, a post on the Kisii University students' blog about the 2nd, a 2024 article in The Standard, and members' LinkedIn posts. The two university pages did not load, so they were read as search results only.
- 2026-12-01: Evans asked for an admin dashboard, which the proposal lists as an extra and spec section 3.2 excluded. He chose: everything public is editable, sign-in by email and password, and a local database until Neon exists. The spec was updated first (section 15). Whether and how the extra is charged to the client is between Evans and the client.
- 2026-12-01: The dashboard uses no auth library and no session library. A session is a random token in an httpOnly cookie scoped to `/admin`, with only its SHA-256 hash in the database, so nothing needs signing or encrypting and a session can be ended on the server. Passwords are hashed with scrypt from Node's own `crypto`. This follows the "database sessions" pattern in the bundled Next.js authentication guide.
- 2026-12-01: Page content is stored as six JSON documents in `site_content`, one for each content file, and not as a table for each kind of thing. The content files stay as the built-in version, so the site still builds with no database. One schema file (`src/content/schema.ts`) draws the dashboard's forms and checks every save and every read.
- 2026-12-01: The public routes moved into the `src/app/(site)/` route group, so that the admin dashboard does not get the public header and footer. No address changed. The not-found page brings the header and footer itself, because it replaces the group's layout.
- 2026-12-01: Every admin page calls `connection()` and reads the session cookie before anything else, so it is never built ahead of time or prefetched into a stored shell. `/admin` is disallowed in `robots.txt` after launch and every admin page is marked noindex.
- 2026-12-01: The local database is PGlite behind a small HTTP endpoint on 127.0.0.1 with a start-up token, because the build's worker processes must share one database and PGlite opens a folder from one process only. `npm run dev` starts it. The end-to-end tests run against a fresh copy, with the admin tests in their own Playwright project that runs after the public tests.
- 2026-12-01: The dashboard's own wording is written in its components, not in `src/content/`. It is not client content and no visitor sees it.
- 2026-12-01: A published notice or document cannot be deleted in the dashboard, only taken down first. Deleting asks for a tick, and the server checks both.
- 2026-12-02: Evans asked for sign-in by username as well as by email address, and for the sign-in `admin` with a short password for now. The username is an optional column (migration 004). The short password is allowed only for an account that `npm run dev` makes in the local database from `.env.local`. The 12-character rule still applies to `npm run admin:create` and to changing a password, so that sign-in cannot be given to an account on the real database.
- 2026-12-01: The drafts leave out what only the client can supply: when and how the association was founded, how many members and chapters it has, its registration, any link to KNDI, and the names of its leaders. The leaders and the addresses are stand-ins ("Name to be confirmed"), and the Mandate section of About Us was removed. The six photos are still placeholders.
- 2026-12-05: The content brief (`docs/CONTENT_BRIEF.md`) was at the top of the repository. It was moved into `docs/`, where the brief itself and `CLAUDE.md` say it lives.
- 2026-12-05: How the brief's three markings went into `src/content/`. The client's wording in quotation marks went in as written, with no `draft()` wrapper, in the client's own spellings ("Organizing Secretary", "programs"). Lines marked Draft, and the labels and linking sentences Claude added around the client's facts, are wrapped in `draft()`. A line marked Confirm is a `[[TODO: ...]]` placeholder where a field needs a value: the addresses, the map link, the theme of the first conference and the venue of the February 2025 gala. Where the content is optional it is left out and the question is listed below: the social media links, the office holders' names, the mentorship programme, the "Vision 2026 & Beyond" aims, the two awards, the stray sub-theme and the events the brief sets aside.
- 2026-12-05: The standing committees, the partners and the client's figures (80+ campuses, 22 webinars, 57 leaders, 1,086 participants, 120+ viewers) went in as the client gave them, although the brief asks the client to confirm that they are current. The brief's own field values use them, and each figure is tied to its year. They are checked again before launch (brief, questions 6, 7 and 13).
- 2026-12-05: Claude's earlier drafts that the client's material does not support were removed, not kept beside the real content: the Functions, Goal and Core values on About Us, the two leadership stand-ins, and the Membership, Mentorship, Training and Competitions entries on the services page. The brief says not to mention mentorship until the client confirms it has started, and plans for a membership fee are not for the site. The footer was redrafted so that none of its links points at a removed entry.
- 2026-12-05: The client wrote its mission as an opening line and four points. On About Us they are joined into one sentence with no word changed, because the Mission card holds plain text. On the home page the four points are the four values cards.
- 2026-12-05: A timeline entry's date is a short label as it reads on the page, such as "8 Mar 2024", "Mar 2024", "2024" or "7–8 Mar 2025", because the client gives some dates to the day and others to the month or the year. The entries are kept in order by hand, oldest first.
- 2026-12-05: The first conference keeps its date, venue and attendance, and its theme and sub-themes are one placeholder, because the client's message and its presentation describe the theme differently (brief, question 10).
- 2026-12-05: The committees and partners are written once, in `about.ts`. The two entries on the services page that list them read them from there.
- 2026-12-05: On Evans's instruction, no page or component was changed for the brief. The content shapes changed (`types.ts`, `schema.ts` and spec section 7 together), so the dashboard already has forms for the new parts of About Us. Until the pages are changed: About Us does not show the timeline, the roles, the committees or the partners, and has no History link in the menu; the home page shows three of the four values cards; Contact Us shows no social media links. The retired `about.leadership` stays in the type, because the About Us page still reads it. The end-to-end test of the History link is marked `fixme` until the timeline is built.
- 2026-12-05: The local database now takes a lock file, `.data/pglite.lock`, and a second `npm run dev` is refused. Claude started one while Evans's own was running, and the launcher opened the same PGlite folder in a second process, which can damage it. It changed no rows and Evans's server kept working, but nothing stopped it from happening.
- 2026-12-05: Evans created the Vercel project by importing the GitHub repository into his own team. The staging address is https://kendsa-website.vercel.app. Checked the same day: the home page loads, `/robots.txt` says `Disallow: /`, and the pages are marked noindex. No environment variable is set yet, so it runs on the sample data and the dashboard has no database to sign in to.
- 2026-12-05: `.env.local` holds `DATABASE_URL_UNPOOLED` and not `DATABASE_URL`. The scripts (`db:migrate`, `db:seed`, `admin:create`) then work on the Neon database, while `npm run dev` keeps using the local database, so local work and the end-to-end tests cannot change the live content.
- 2026-12-05: Neon makes a copy of the database for each preview deployment (the integration's Preview branching is on, Production branching off), so a preview's dashboard cannot change live content. Until launch every commit goes to `main`, so no preview exists yet.
- 2026-12-05: On Evans's word, `npm run db:migrate` applied the four migrations to the Neon database. `db:seed` was not run, so it holds the two conference notices and no sample rows, no documents and no officer's account.
- 2026-12-05: Evans chose a Cloudinary account of his own for the photos (spec section 14, D5): the cloud name is `da6qvj8c`. He first named another of his accounts, `dizwm3mic`, which holds his other files, and changed to this one the same day. If the account is not handed to the client, the photos and posters have to be moved at handover to one the client owns, with the same public IDs, and the cloud name changed in Vercel.
- 2026-12-05: Site search now also looks through the text of Home, About Us, each entry on the services page and Contact Us, not only titles and one-line summaries. Evans found that search "was not working" on the staging site: words from the client's own text, such as "mission" or "Makerere", found nothing. Spec section 6.7 is updated. The parts of About Us that the page does not show yet are left out of the index until their blocks are built.
- 2026-12-05: The home page photos are `DSC01918` for the hero (four young people outdoors), `DSC02069` for the image band (six people in a row in a hall) and `DSC03464` for the values section (two women at a table). Evans uploaded them and Claude matched each to the shape of its place. `DSC03461` is uploaded and not used. The `alt` text says only what each photo shows and is marked as a draft, because nobody has said who is in them or where they were taken. The band's photo sits behind the tagline and has an empty `alt`. In this Cloudinary account a photo's public ID is its file name, without the folder.
- 2026-12-05: The photos went onto the staging site on Evans's instruction, for the design review. The staging site keeps search engines out. The client's permission to publish them was question 14 of the brief. Evans said later the same day that the client has given it.
- 2026-12-05: Evans asked for a catchier, more modern look with the same sections and purpose, and for the designs to come from Google Stitch. Four designs of the home page are in his Stitch project "KENDSA website redesign", with a mobile and a dark version of the one chosen. He said to go with the one that fits without asking, and Claude chose "Editorial Bento & Deep Green": the largest change in feel that stays inside KENDSA's two greens. "Vibrant Campus Magazine" brought amber and a serif typeface, which are the client's to agree. Spec version 1.5 describes the result.
- 2026-12-05: Only the look came from Stitch. Its text, phone number, email address, news items and photos were filler and none of it was used. The client's wording and photos are unchanged, and no section was added or removed.
- 2026-12-05: Where the Stitch design and the rules of this project disagreed, the rules won. The highlight strip has dark text, because white on the accent green is 3.3 to 1. The cards keep their numbers, in a small tile, where Stitch drew an icon for each service: an icon would need a new content field and a choice for every entry an officer adds. Its amber "Flagship" badge was left out, as a claim and a colour nobody supplied.
- 2026-12-05: The header is one floating bar that stays in view. One row holds the logo, the navigation and the search field only from 1280px, so from 1024px to 1279px the search is a round link to the search page. The association's full name moved from under the logo to the top bar. The quick links stayed, on the green block under the bar.
- 2026-12-05: With the new look, two of the page changes that were waiting went in, because the new components could not be drawn without them: the values section shows the four points of the mission (spec section 6.1 already allowed four), and a featured item with no description leaves no gap. The other three still wait: the new blocks on About Us, the social links and single column on Contact Us, and the menu's "All Services" and "service" labels.
- 2026-12-05: The second typeface, Plus Jakarta Sans, comes through `next/font` like Inter, so no dependency was added.
- 2026-12-05: Evans asked about the other pages and their content ("what about the other pages? even their content?"). Claude took that as the go-ahead for the page changes that were waiting, and built them in the new look: About Us shows the history timeline, the leadership structure, the standing committees and the partners, and its vision and mission are cards; What We Do, News & Notices and Downloads set their entries in cards on a tinted background; Contact Us is one column when there is no map and shows the social media links when the content has any. It has none yet.
- 2026-12-05: Stitch also drew About Us in the same style, in the same project. Only its layout was used: its events, universities and role descriptions were invented and none of them is on the site. Every entry on About Us is the client's, from `src/content/about.ts`.
- 2026-12-05: No office holder is named and no photo of one is shown: the content has roles only, until the client answers question 5 of the brief. The "Vision 2026 & Beyond" aims stay out until it answers question 9.
- 2026-12-05: Headings for the four new parts of About Us are interface labels in `src/content/ui.ts`: "History", "Leadership structure", "Standing committees" and "Partners", the names the content brief gives them.
- 2026-12-05: The What We Do submenu's last link reads "Overview" in place of "All Services", and the page's jump menu says "section" in place of "service". Neither depends on what the client decides to call the page.
- 2026-12-05: `about.leadership` is gone from the types. The schema had dropped it already, so the dashboard never offered it after 5 Dec 2026.
- 2026-12-05: Evans said that KENDSA has no physical office. The office address and the map link are now empty and the map's picture is left out, so the footer and Contact Us show neither. `site.mapImage` became optional (spec section 7), which also takes the placeholder map out of `npm run content:check`. The question of where a map image would come from is closed. The postal address stays a placeholder: nobody has said whether there is one.
- 2026-12-05: The Contact Us page's description for search engines said "Phone, email and address". It now says "Phone number and email address".
- 2026-12-05: Evans did not like the inner pages as Claude had restyled them, and asked for them to be designed in Google Stitch and then built and deployed without asking. Stitch drew About Us, What We Do, News & Notices, a single notice, Downloads, Contact Us and Search in the style of the home page, in the same project, and each page was rebuilt to match its screen. From now on a page's design comes from Stitch first.
- 2026-12-05: What was not taken from Stitch's screens, because nobody supplied it: its text, events, universities, people and file names; the one-line descriptions it wrote under section headings; its "Flagship Gathering" and "Official Postal Box" labels; and an icon for each reason, committee and entry. Numbers in tiles stand where it drew icons.
- 2026-12-05: Stitch drew each conference and each partner on What We Do as a small card of its own. The content holds them as text and a list of points, so they show as text and as a tinted list. Splitting them into cards would need new content fields: ask Evans if the client wants it.
- 2026-12-05: On About Us, "Why It Exists" is still the client's Markdown: an opening line and three entries with bold titles. The page reads that shape and shows the entries as cards, as Stitch drew them, so an officer can still edit it as text.
- 2026-12-05: Contact Us opens with "We would love to hear from you.", which is draft wording in `pages.contact.intro`. Each phone number and the email address have a button, "Call" and "Email us", and show as text beside it.
- 2026-12-05: The newest notice leads the first page of News & Notices in a larger card. Stitch tinted some of the other cards at random: all are white here.
- 2026-12-05: On Evans's word ("attach"), one statement set the poster link and its label on each of the two conference notices in the Neon database, as spec section 7.2 gives them. Nothing else in the rows changed. The links are full Cloudinary addresses ending in `.jpg`, the form the dashboard's "Link to the file" field takes. They hold the cloud name `da6qvj8c`, so they have to be changed if the photos move to another account. The local database and the tests' database have no posters.
- 2026-12-05: Evans sent a checklist for the interface: parts that are reused, and proper handling of loading, empty and failed states, edge cases, small screens and accessibility. It is read as a standard for this site and not as new scope: no page, form or dependency was added. An audit against it found six gaps, now closed. A list with nothing in it showed one grey line. A dashboard page that failed showed the framework's bare error page. The dashboard gave no sign while a page was fetched. The label pill, the icon tile and the white card were copied from page to page. A notice that was the only one left a hole beside its card. A short page left a white strip above the footer on a tall screen.
- 2026-12-05: The not-found page and the empty Downloads page were drawn in Stitch first, in the same project, and the state card follows them. Stitch's own line under "There are no documents yet." is not on the site. The lines under the empty lists are interface labels in `src/content/ui.ts` and say nothing about the client.
- 2026-12-05: The public search form keeps no loading state of its own. It is a plain form, so the browser shows its own, and search still works without JavaScript (spec section 6.7). The dashboard needs JavaScript already, so it shows an outline while a page is fetched.
- 2026-12-06: Evans uploaded four photos of the 3rd conference (6 and 7 March 2026, Kenyatta University) and four of the 2nd (7 and 8 March 2025, Egerton University), and said what they are. Each set sits with its event in the History timeline on About Us, which is where the brief sends event photos (section 8). An event now holds up to four photos, `photos`, in place of one, `image`: no event had a photo yet, so nothing is lost. Stitch drew the entry with four photos first, and the photo grid follows it: one large photo, a wide one beside it and two small ones under that.
- 2026-12-06: In Cloudinary the eight public IDs kept the whole file name, such as `IMG_2745.jpg`, so their addresses need the file type a second time and the content gives them as `IMG_2745.jpg.jpg`. The descriptions of the photos are drafts and say only what each one shows. The client's permission of 5 Dec 2026 is taken to cover these photos as well: Evans to say if it does not.
- 2026-12-06: Evans sent the client's registration poster for the 2027 conference, with no text. It is read as the client's third announcement of the conference, so it becomes a notice (spec section 7.2, notice 3), written from the poster, in `db/migrations/005_registration_notice.sql`. It is not a registration page or a payment page: those stay outside the scope (spec section 3.2), and the client's request for a payment page is still on hold. The notice gives every date and fee and sends readers to the poster for the payment details, which are typed nowhere.
- 2026-12-06: The fees in that notice are three short lists and not the poster's table. A table with a column for each fee is wider than a 360px screen, so on a phone one column sat out of sight until the table was scrolled.
- 2026-12-06: Migration 005 is not run on the live database yet. It changes the production database, so it waits for Evans's word (`CLAUDE.md`). Until then the notice shows on a local or test build and not on the staging site.
- 2026-12-06: Evans uploaded four more photos and named their event: "The 6th International Nutrition and Dietetics Scientific Conference (KNDI) Kisii University". The History timeline had no such entry, so it has a new one, with that name, the place and the four photos. It is KNDI's conference, and the entry says nothing about KENDSA's part in it, because Evans gave none. He gave no date either, so the date is a `[[TODO]]` placeholder and not a guess. The entry sits after the 3rd conference because the photos' file names are dated 11 and 14 November 2026: it moves if the real date says otherwise. The photo of six people is first, as the largest, because it shows the most people.
- 2026-12-06: Evans asked for "the poster for annual conference" on the large green card of the home page's services grid, where he saw an empty space. Of the client's three posters the theme poster is the one for the conference itself, so it is the one used: the call for abstracts and the registration details each have their own notice. Stitch drew the card with a poster first (screens "KENDSA Home - What Does KENDSA Do Section" and its mobile one): the whole poster on the right of the card with the words on its left, and under the words on a phone. The build follows it, with the poster given half of the card from 1024px, not five twelfths, so that it is easier to see. The poster is a field of the service, `image`, and not of the home page, so it stays with its entry if the order changes (spec version 1.9). The card's title is a size smaller when there is a poster, as Stitch has it.
- 2026-12-06: Evans pasted an office holder's biography with a portrait, and had put another's biography in the project folder as a document. Both are read as material for the leadership structure on About Us, and as each person's agreement to be named: Evans to say if either is not for the site. Stitch drew the section with people in it (screens "KENDSA About Us - Leadership Structure Section" and its mobile one), from placeholder names only, since a real person's details are not sent to an outside service. The build follows it: the person sits under a rule at the foot of the role's card, and "Read biography" opens the text in place. The open card takes the whole row through `:has()`, with no script; a browser without `:has()` opens the biography inside the narrow card. The pasted biography had no name, so the name is a placeholder, and its last sentence was cut off, so the end is a placeholder too: neither is guessed. The line "– KENDSA" is dropped from the line under the name, as the page is KENDSA's own.
- 2026-12-06: Evans asked for the profile photos to be at the top. Stitch redrew the section (screens "KENDSA About Us - Leadership Structure (Redesigned)" and its mobile one): the portrait at the top of the card above the role's title, and each card as tall as its own content. The build follows it, with one change: the portrait is a square, where Stitch has a wide frame, because both portraits are close head shots and a wide frame cuts them at the chin. The portrait stops at 320px wide, so it stays a portrait when an open biography gives its card the whole row. The second portrait came with the one word "secretary" and is read as Elaine Kagai's, since hers was the portrait asked for: Evans to say if it is another secretary's.
- 2026-12-06: Evans asked for the documents he had put in the project folder to be gone through. Two are the profiles already used. Of the other three, the certificate of registration and KNDI's letter of no objection are official documents, so the History timeline gains an entry for each, with the document's own date and, for the certificate, its number: the wording is a draft. The "History of KENDSA" text is not used as wording: it has no author, follows one office holder more than the association, names people who have sent no profile, and differs from the client's other material on the conference themes, the Treasurer's name and the office (brief, section 5). Neither official document is published as a file, and none of the five is committed: the GitHub repository is public, so they are in `docs/client-private/`, which git ignores.
- 2026-12-09: Evans sent the Organizing Secretary's profile, a document with a portrait, in a chat with Claude on claude.ai and with no other word. It is read as the profiles of 6 Dec 2026 were: material for the leadership structure on About Us, and her agreement to be named. Evans to say if it is not for the site. Her document spells KENDSA out as "Kenya Nutritionists and Dietitians Student Association". That is not the name Evans confirmed on 1 Dec 2026 (spec section 14, D9), and it is close to KNDI's own name, so her opening sentence carries the confirmed name in its place and nothing else in her wording is changed: Evans to say if her own form should stand. The same name is in the document's first line, which is left out, as "– KENDSA" was from the Treasurer's. Claude cannot reach Cloudinary from that chat, so the portrait is not uploaded and her card has no photo until Evans uploads it and gives its public ID. The document is not committed, because the repository is public
- 2026-12-09: Evans uploaded two portraits to Cloudinary himself, `IMG-20261209-WA0001` and `IMG-20261209-WA0002`, and connected Cloudinary to the chat. Through that connection Claude can list the library, but it cannot send a file to it or look at a picture in it. Evans did not say whose each portrait is, so each is matched to a photo he sent in the chat by its shape and by the colours Cloudinary reports: `IMG-20261209-WA0001` is 1280 by 1152 and mostly white, olive and green, as the photo sent with the Organizing Secretary's profile is (1390 by 1252, a white wall, leaves and an olive shirt). It is on her card. Evans to look at the card and say if the match is wrong. The uploads are smaller copies of the photos sent in the chat, which is enough for a portrait 320px wide
- 2026-12-09: Evans sent a second profile in the chat the same day, with a portrait and no other word: Njoroge Hilda, "Personal Secretary to the President, KENDSA". It is read as the others were, as material for the leadership structure and as her agreement to be named. The post is not one of the six roles in the client's presentation, so the leadership structure has a seventh card for it, after the six, which keep the client's order. The spec is silent on a role the client did not list, and a card at the end is the simplest place that claims nothing about rank: the client is to say if the post belongs there and where. The client gave no line on what the role does, so that line is a draft made from her biography, and it says only what the biography says. Her portrait is `IMG-20261209-WA0002`, 1280 by 1125 and mostly black with some teal, as the photo sent with her biography is (2000 by 1758, a dark background and a teal cardigan). The line "Dec 6, 2026 · @Dr.Hilda" under the document's title is left out: it is the document's own date and a handle, not part of the biography
- 2026-12-09: Evans sent a third profile in the chat the same day, a PDF with a portrait and no other word: Ivy Njeri Njoroge, Vice President. She is on the Vice President's card. The PDF opens with a block like a business card: her name, two lines of titles, her photo, and her own email address, phone number, city and Instagram handle. None of it is used, as the President's letterhead was not, and her contact details are written nowhere in the repository, which is public. The biography under it is word for word, with her bold phrases kept and the document's heading, "Full professional bio", as its one heading. The card has no line under her name: the lines in the block call her a dietitian and a nutritionist while the biography says she is still studying, and KNDI registers both professions, so that wording is the client's to confirm before it stands on its own on a card. The same words inside the biography stay, as her own, and are on the list to confirm. Her biography and the President's describe what seems to be one award in two ways: neither is changed. Her portrait is `IMG-20261209-WA0003`, which Evans had uploaded: 413 by 531, the size of the photo he sent, and mostly white, maroon and black as it is
- 2026-12-09: Evans uploaded two photos and wrote "2024 gala dinner pictures, more maybe to come". They go on the timeline entry for the 1st Annual KENDSA Gala Dinner (7 December 2024), which is the only gala dinner of 2024 in the timeline: the gala of 7 February 2025 is the NDA's. His second upload is on its side. The content has no way to turn a photo, so Claude made an upright copy in his Cloudinary account, `IMG-20261209-WA0005-upright`, by giving Cloudinary the address of his upload turned through 270 degrees, and the entry uses that. Nothing of his was changed or replaced. The posed photo is first, because the first photo is the larger one once an event has three or more. The client's permission of 5 Dec 2026 is taken to cover these photos as well: Evans to say if it does not
- 2026-12-09: Evans uploaded one more photo and named it: "Photo of the 54th session of the codex committee on Food hygiene". It is on that entry in the timeline, `IMG-20261209-WA0006`, the one upload with the size of the photo he sent in the chat, 719 by 477. The description says what the photo shows and reads the session's name from its backdrop. The photo looks like the session's own group photo, so whether it may be published, and with what credit, is the client's to confirm (brief, section 8)
- 2026-12-09: Evans sent the address of a form with the words "link is ready!". It is the client's registration form for the 2027 conference, a Google Form headed with the conference's name, its dates, Kisii University and the theme, and giving the association's own email address, so it is taken to be the client's. Asked where it should go, Evans chose the home page's highlight and not the registration notice or the conference's card. The highlight now announces registration and its button opens the form, in a new tab. The spec lets the highlight open one of the organisation's online services on another site (section 6.1), and linking to the client's form builds no form, payment or registration, so section 3.2 stands (spec version 1.11). The wording is a draft: the heading follows the client's own "Call for abstracts is now open", and the dates, the place and the early bird deadline are from its posters. The call for abstracts keeps its other links: the hero's second button, the conference's entry on the services page and the footer. The registration notice does not carry the form's address: Evans did not choose it, and the notice is not on the live database yet (migration 005)
- 2026-12-09: The tests of the migrations in `tests/unit/database.test.ts` are given thirty seconds each, not the five a test has by default, on Evans's word. Two of them start a Postgres of their own, and on GitHub's machines that took 5.4 to 6.0 seconds when it failed and about 3 when it passed. The same timeout had failed 7 of the last 30 runs on `main` and most runs of the pull request of 9 Dec 2026. What the tests check is unchanged
- 2026-12-09: Evans sent the certificate of registration again, with the association's letter of 2 January 2024 asking KNDI to approve its inaugural conference, and wrote "Include only certificate numbers". The certificate's number, SOCA-AKTYOWB, was already in the timeline, and nothing else from the certificate is on the site. The letter has no certificate or reference number, so nothing from it is used. Neither document is published or committed. Asked whether the timeline's entry for KNDI's letter of no objection (10 July 2024) should go as well, since it has no number either, Evans said yes, so it is taken out. The timeline has 14 entries. With his answer Evans sent the "History of KENDSA" text again, with no word on it: it stays unused as wording until he says what he wants from it (brief, section 5)
- 2026-12-09: About Us gains a part, "How It Began", after "Why It Exists": four short paragraphs on how the association began, drawn from the "History of KENDSA" text. Claude offered a short text from that document for the client to approve, in the message that asked whether to merge the change above, and Evans answered "Ok". So it is prepared on a branch, `history-text`, and joins `main` only on his word. It is one more entry in `about.sections`, which the page already shows as running text, so no code and no content shape changes and the spec stands (section 6.2). The heading follows the client's own "Why It Exists". The wording is Claude's and a draft. Every fact is the document's, and the text keeps to what the client's other material also says: the President's profile, the certificate of registration and the timeline. It leaves out what differs from that material, the document's passages on one office holder and the people it names in passing (brief, section 5). It is not under the "History" heading, because that part is the timeline and takes no text: putting the two together would need a new field, which can follow if the client wants it. The menu's "History" still opens the timeline
- 2026-12-13: Evans sent 18 partner logos, with the words "Partners logos". They go on About Us, in the Partners part, where a partner can now carry a logo (`logo` on a partner, in `types.ts`, `schema.ts` and spec section 7 together). The logos are files in `public/brand/partners/` and not Cloudinary uploads: the project keeps logos in `public/brand/`, they are public marks, and Claude cannot upload to Cloudinary from where it works. Only the backdrop around each was changed, and each was trimmed (spec section 9.2). The name is shown with each logo, so the logos have an empty description. Partners with a logo come first. A new token, `--color-logo-panel`, keeps the logos on white in the dark theme too (spec section 10.2)
- 2026-12-13: Fifteen of the logos are for organisations that were not on the list. They are added as partners, named as their logos name them, with no line on what the partnership covers. Partnerships Across Borders on What We Do now lists only the partners with such a line, so companies and bodies in Kenya do not appear there as partners in other countries. The dashboard takes up to 40 partners, up from 16 (brief, section 4)
- 2026-12-13: KNDI's logo is among them. CLAUDE.md says never to reuse the reference site's logo. That rule keeps KNDI's identity out of KENDSA's own branding. Here the client supplied the logo to show KNDI as one of its partners, as the site already names KNDI in its History. It joins `main` only on Evans's word, and the question that asks for it names KNDI's logo
- 2026-12-13: No row of partner logos on the home page. Its nine sections follow the reference layout (spec section 6.1), so one would be a new section: ask Evans if the client wants it
- 2026-12-13: Evans asked for the leadership certificates "at leadership development". An entry on What We Do can now carry up to 12 pictures, `photos`, shown under it and each opening full size, so a certificate can be read (spec version 1.13, sections 6.3 and 7). Leadership Development has seven. Certificates are documents about named people, so they are in Cloudinary and not in the public repository
- 2026-12-13: Evans uploaded the certificates as PDFs, which a page cannot show as pictures. Claude made a 1600px picture of each in Cloudinary, from the PDF's first page, in the `kendsa` folder, and the page uses those. The PDFs are unchanged. Of his uploads, one was a second copy of Fidelis Seteiyian's, and one, Maina Erick's, had not been sent in the chat, so Claude has not seen it: its description gives the name from the file name and the year only. Elleanor Ebagole's, which he sent in the chat, was not uploaded, so it is left out until it is (brief, section 3)
- 2026-12-13: The client corrected the timeline's photos, through Evans: the four on the 2nd conference (Egerton University, March 2025) are of the 1st (University of Nairobi, March 2024). They moved to the 1st conference in the same order, and the photo Evans had given the 1st conference, `IMG_3304`, from the same set, is left out, because an entry shows four at most and it is the smallest file. The 2nd conference shows no photos until the client's own arrive (brief, section 8)
- 2026-12-13: The client asked, through Evans, for the Nutrition Academy Food and Nutrition Awards of 24 April 2026 in the timeline, with three photos Evans uploaded. George Omollo pointed to a place between the Food & Nutrition Symposium and the 3rd conference, but the timeline runs oldest first and the date comes after the 3rd conference, so the entry sits after it. The client is to confirm the date. Claude saw only one of the photos, so the other two have plain descriptions (brief, section 8)
- 2026-12-13: Evans uploaded 11 photos in all for the Food & Nutrition Symposium. A timeline entry showed four at most, so it now takes up to 12: the first four are laid out as before, and any more are under a button, "More photos", that opens them in a plain grid. It keeps an event with many photos from stretching the timeline, and needs no script. Spec version 1.14, sections 6.2, 7 and 10.4. The first three are George Omollo's, in his order. Claude has not seen the other eight, so their descriptions are plain until someone checks them
- 2026-12-13: The client called the two photos on the 2nd conference the wrong photos. Evans uploaded four others from the client's message, which their camera data dates 7 and 8 March 2025, the conference's days. They replace the two, which stay in Cloudinary unused. The camera data is how Claude, unable to see the photos, could tell they were right (brief, section 8)
- 2026-12-13: The client said the seven photos under "More photos" on the Food & Nutrition Symposium were not rightly placed, and pointed to the Nutrition Academy Food and Nutrition Awards. Six moved there, with descriptions Claude wrote from the client's screenshot. The seventh is a poster for an evening on 7 February 2025, and nobody has said which event it belongs to, so it is left off the site rather than guessed (brief, section 8). The symposium keeps the photo Evans uploaded with the seven that the client did not mention. Superseded on 14 Dec 2026, below
- 2026-12-13: The client said sponsors and partners had been combined. About Us gains a part for sponsors after the partners, `about.sponsors`, laid out the same way (spec version 1.15, sections 6.2 and 7). The nine companies and institutes among the logos moved there, and the student and nutrition associations stay partners: the simplest split that fits what the client said, to be confirmed with him (brief, question 21). The sponsors sit on the tinted surface with white cards, so the two lists read as two. The strip at the foot of the page is on the same tint, so it gained a rule along its top
- 2026-12-13: The client said logos are missing for five partners. They are not taken from the organisations' websites, since CLAUDE.md allows only the client's own material: they wait for files from the client (brief, question 21)
- 2026-12-13: The client placed the awards between the symposium of 21 November 2025 and the 3rd conference of 6 and 7 March 2026 a second time, but its date, 24 April 2026, puts it after the conference. The timeline is in date order, so it stays after the conference until the client confirms the date. Superseded on 14 Dec 2026, below
- 2026-12-13: A timeline entry can carry a document, such as a letter: what it is, then a picture of each page, shown whole and each opening full size in a new tab, as the certificates on What We Do do (spec version 1.16, sections 6.2, 7 and 10.2). The timeline's photo grid cuts photos to fit their tiles, which would cut a page, so a document has its own part under the photos. Each page sits on a panel the shape of an A4 page, white in both themes (`--color-paper`). What We Do and the timeline share the code that finds a picture's full-size address
- 2026-12-13: Evans sent KNDI's circular of 26 January 2024 with the words "Add it" and George Omollo's screenshot of the timeline's entry for the launch, so it goes on that entry as a document. Evans asked for this document in so many words, so all of it goes on the site: an exception, on his word, to his instruction of 9 Dec 2026 that only certificate numbers go on the site from official documents
- 2026-12-13: The circular's pages come from Cloudinary, like the other client documents and photos on the site, and not from the public repository. The chat cannot upload to Cloudinary, so the content names the four pictures Claude will make there from the PDF once Evans uploads it, `kndi-circular-2024-01-26-page-1` to `-page-4`. Until then they are missing pictures, so the change waits on a pull request of its own, built on the client's corrections
- 2026-12-13: The circular carries KNDI's letterhead, logo and stamp. As with KNDI's logo among the sponsors, the client supplied it to show KENDSA's link with KNDI. It is not taken from KNDI's site, and none of it becomes part of KENDSA's own branding
- 2026-12-14: Evans showed what the client meant on 13 Dec 2026. The seven photos and the poster are of the NDA 1st Annual Awards Gala of 7 February 2025: the client sent them in reply to a question about that entry, saying to begin from the poster. All eight are on that entry, the poster first, and the six moved to the Nutrition Academy Food and Nutrition Awards are off it. The order after the poster is Claude's, so that the photos laid out show the evening best. The client's reply also settles that the album of 7 February 2025 shows the gala, so its placeholder gives way to the venue the album message names, CHAK hotel, Nairobi, as the client wrote it. In the photo grid the poster is cut to its tile, like every photo there
- 2026-12-14: The Nutrition Academy Food and Nutrition Awards keep the three photos Evans uploaded for them, in the order the client sent them in, with descriptions from the client's messages. The client pointed a third time to a place between the symposium and the 3rd conference, so the entry is there, on his word, though the timeline otherwise runs oldest first and its date, 24 April 2026, comes after the conference's. The client is asked once more to confirm the date. Superseded on 14 Dec 2026 as to the place, below
- 2026-12-14: Evans confirmed that KNDI, ATRI and NRDC are sponsors, so the nine stay apart from the partners as they are. He gave Shalina's name as "Shalina healthcare Kenya limited", so the sponsor is named "Shalina Healthcare Kenya Limited", with the capitals of a company's name
- 2026-12-14: Evans confirmed the date of the Nutrition Academy Food and Nutrition Awards, 24 April 2026, after being told that the place the client pointed to put it before the 3rd conference of 6 and 7 March 2026. The awards were not earlier in 2026, so the entry goes back after the conference, in date order like the rest of the timeline. It moves if the client still wants it before the conference
- 2026-12-14: Evans said KNDI's circular can be shown whole, signature, stamp and named officials included, since it is an official document, so it stays as it is on the timeline
- 2026-12-14: Evans sent logos for four of the five partners without one: MUHUNSA (Makerere), LMMU (Levy Mwanawasa), the University of Karachi's crest and ENDietS. They were prepared as the others were (spec section 9.2): MUHUNSA's black backdrop became white, a screenshot line came off ENDietS, the Instagram handle and watermark under the Karachi crest were left out, and LMMU's picture keeps its grey block. They came as JPEG, so they stay JPEG. The ANSS and CHAUFOSNA files he sent after them are the logos the site already shows, so those are unchanged
- 2026-12-14: Evans sent Brian Murithi's profile and portrait. He is named as the Secretary General with the profile as his biography, word for word, and the portrait at its own size, 320 by 470px, since a larger copy would only be blurred. His name is spelled as in his own profile, "Murithi"
- 2026-12-14: Evans sent Soy Afric's logo with no words, as a PDF on its letterhead. Soy Afric is a company, so it is listed with the sponsors, last, until Evans says otherwise. Only the logo picture inside the PDF is used, trimmed to its mark; the letterhead and its contact details are left out

## Waiting on Evans or the client

Claude keeps this list current: what is needed, who from, and which task it blocks.

- The reference screenshots in Appendix B, from Evans. Phases 2 and 3 were built without them, so the layout has not been compared with the reference site
- Which Vercel account or team holds the project, Hobby or Pro, and who pays, from Evans (spec section 14, D5). The client may also need a seat to reach the Neon console (spec section 8.6). Blocks the last task of Phase 1
- The Cloudinary account, the client's photos and their public IDs, and the two posters uploaded and attached to their notices, from Evans (Phase 7). The client shared five albums on 3 Dec 2026. Evans chooses photos for the hero, the image band, the values section, About Us and the timeline, preferring the newest for the home page, and first confirms with the client that each may be published and whether the photographer is credited (brief, section 8). The three home page photos are in since 5 Dec 2026, on the staging site only. The two posters are on their notices since the same day. Still needed: the client's permission and any credit, and photos for the timeline if it is to have any
- The design review with the client on Home, Services and `/styleguide`, and its written approval, from Evans (Phase 3). The site was built past this point without it, so changes the client asks for will touch finished pages. Up to two rounds are included
- Lighthouse run again on the Vercel address, and once more after launch, by Claude when Evans asks (Phase 6). The SEO score cannot reach its target while the site is marked noindex
- The client guide checked against the dashboard on the live site and against the real Cloudinary screens, with screenshots added, by Evans and Claude (Phase 9). It was rewritten for the dashboard and is still a draft
- An account for each officer, made by Evans with `npm run admin:create` once the Neon database exists (spec section 15.3). Evans needs each officer's name and email address from the client
- Whether officers should be able to upload photos and files from the dashboard. It is not built: an officer pastes a Cloudinary link or public ID. It needs the Cloudinary account and its API secret
- A decision from Evans on whether the dashboard, an extra in the proposal, is charged to the client, and the client's agreement to it
- Whether Contact Us becomes a sixth top-level menu item, from Evans. The spec's default keeps it in the About Us submenu. Needed by Phase 2
- The official form of the conference theme, from the client. The spec has "Climate-Resilient" and "Future-Ready", and both posters have no hyphens. Needed by Phase 4
- The dates the two conference announcements were first posted, from the client. Recommended, because otherwise both notices carry the date Phase 4 runs, which is neither the announcement date nor launch day. Needed by Phase 4
- How readers who cannot see the call for abstracts poster get the payment details, from Evans. Suggested: Evans copies them from the client's own text into the notice in the Neon console in Phase 7. Claude never types them
- Photos for the design review, from the client through Evans, by about 8 Dec 2026. The hero text and the list of what KENDSA does arrived on 3 Dec 2026. Without photos the design is approved on placeholder shapes
- The client's approval or replacement of every draft in `src/content/`, through Evans. `npm run content:check` lists them and fails until none is left. On 5 Dec 2026, 42 are left: the summaries and descriptions of the eight entries on the services page, two of the featured items, the button and link labels, the footer, the menu label "What We Do" and three page descriptions. Both presentations were written to be spoken at a conference, so the client also reads its own wording on the pages at the design review
- Approval of the colours in spec section 10.2, from the client. Due at the design review (Phase 3)
- Whether to go live before 15 January 2027, from Evans and the client (spec section 14, D8). The call for abstracts closes 15 days after the agreed date
- The dashboard still says "service" in a few of its labels for the What We Do entries. They follow the client's answer on "What We Do" (brief, question 4). The public pages no longer use the word
- The registration notice on the live site, from Evans: `npm run db:migrate` run by him, or his plain word that Claude may run migration 005 on the Neon database. He uploaded the registration poster to Cloudinary on 6 Dec 2026 as `prices`, served at `https://res.cloudinary.com/da6qvj8c/image/upload/prices.jpg`. Once the notice exists that address goes in its file field, labelled "Registration details poster", in the dashboard or by Claude on his word. The poster carries the payment details, so the notice is not complete without it
- The home page's highlight strip announces registration since 9 Dec 2026, on Evans's instruction, and opens the client's registration form. Still needed: the client's approval of its wording, which is a draft, and a change to its last sentence after the early bird deadline, 28 December 2026, in the dashboard or in `src/content/home.ts`: the late bird deadline is 2 March 2027
- Whether to add paying to attend the conference, from Evans and the client. On 5 Dec 2026 the client asked, through Evans, for a payment page for people attending the event, with an invitation sent once someone has paid. It needs a form for visitors, payments and registration, which spec section 3.2 excludes and the proposal quotes separately. Nothing is built. Evans decides between a link to a ticketing service the client runs, which needs no change to the scope, and building it as a quoted extra, with the spec updated first. On 9 Dec 2026 the client's own registration form was ready, a Google Form that also takes payment details, and Evans had the home page's highlight link to it: a link, so the scope is unchanged. Still open: whether that settles the client's request, or it still wants a payment page built
- From Evans to the client: the "member portal" in both presentations is not part of this project. It needs sign-in and member records, which spec section 3.2 excludes, so it is a separate piece of work with its own quotation (brief, section 10). No part of it is built
- Questions for the client, from the content brief of 3 Dec 2026 (section 11), through Evans. Each one names what waits for it:
  1. The link to each social media profile. Until then `site.socials` is empty and the footer shows no social media icons
  2. Whether there is an office address to show. Answered on 5 Dec 2026, by Evans: there is no physical office, so the site shows no address to visit and no map. Still open: whether there is a postal address. Until then it is a placeholder
  3. Whether KNDI knows that the students' site follows the layout of its own site. The hero and About Us now say "under the mentorship of KNDI", in the client's words
  4. The label "What We Do" in place of "Services". It is in use as a draft
  5. Whether to name the current office holders and show their photos. Six are shown, from the profiles Evans supplied. Three since 6 Dec 2026, each with a portrait: George Omollo, President; Stephen Arnold Kiplagat, Treasurer; and Elaine Kagai, Secretary for Public Relations and Media Affairs. Three since 9 Dec 2026, each with a portrait: Ivy Njeri Njoroge, Vice President; Joan Wawira Muchiri, Organizing Secretary; and Njoroge Hilda, Personal Secretary to the President, a post that is not among the client's six roles. Still needed: the end of one sentence in the Treasurer's biography, which is a placeholder on the page; Evans's word that the portrait uploaded as "secretary" is Elaine Kagai's; Evans's word that each of the three portraits of 9 Dec 2026 is on the right card; Evans's word on the association's name in the Organizing Secretary's opening sentence (see "Decisions made", 9 Dec 2026); the client's word that the post of Personal Secretary to the President belongs in the leadership structure, its place in the order and its own line on what the role does; the client's word on three points in the Vice President's biography: the words "a Nutritionist and Dietitian" for someone still studying, the award that the President's profile also lists, and the mention of her own brand and business (brief, section 4); a larger copy of the Vice President's portrait, which is 413 by 531; the three profile documents put in `docs/client-private/` by Evans; and the one office holder left, the Secretary General
  6. The current list of standing committees. The three from the 2026 presentation are in; the 2025 one also mentions Research and Public Health
  7. Whether each of the eight partners is still current
  8. Whether the mentorship programme has started. It is not mentioned anywhere on the site
  9. Whether the "Vision 2026 & Beyond" aims should be published. They include targets, and are left out
  10. The theme of the first conference, and where "Artificial intelligence and personalized nutrition" belongs. The first conference's theme and sub-themes are a placeholder on the services page, and the stray line is left out
  11. Who gave the two awards, and when. They are left out
  12. Whether the album of 7 February 2025 is the NDA Awards Gala. Answered on 13 Dec 2026, by the client: it is, so the gala shows the venue the album message gives
  13. Current figures for chapters, leaders and webinars. The site uses the figures from the presentations, each tied to its year. Check them before launch
  14. Any photographer credit for the photos. The client permitted publishing them on 5 Dec 2026, by Evans's word
  15. Still open from before: the name on the payment accounts, the colours, and whether to go live before 15 January 2027
  16. The exact dates of KNDI's 6th International Nutrition and Dietetics Scientific Conference at Kisii University, and what part KENDSA took in it. The timeline gives the year, 2026, from the President's profile, and says only the event's name and place
  17. From the documents of 6 Dec 2026: whether the registered name, "Association of Nutrition and Dietetics Students Association of Kenya", should appear on the site; whether the certificate and KNDI's letter should be offered on the Downloads page, answered on 9 Dec 2026 by Evans: only certificate numbers go on the site, so neither is offered and the timeline no longer has an entry for the letter; which order the Treasurer's names go in; which motto is current; and the theme of the 1st conference, now given in three ways by five sources, three of which agree (brief, section 6). Until then the site keeps what it has
  18. From the draft "How It Began" on About Us: its wording; whether Dr. David Okeyo and Prof. Ruth K. Oniang'o are to be named in it, and how each is styled; whether a co-founder is to be named; and whether "launched" belongs to September 2023 or to the conference of 8 March 2024 (brief, section 5). Until then the text is a draft, and the introduction and the timeline keep the client's "Launched in September 2023"
  19. From the partner logos: each name as written; a line on what each partnership covers, where the client wants one; that each organisation is happy for its logo to be shown; and a larger file of Surgipharm's logo (brief, section 4). Until then the 15 new organisations, six partners and nine sponsors since 13 Dec 2026, show their name and logo only
  20. From the certificates on What We Do: that the people named agree to their certificates being shown; that the signatures of George Omollo and Dr. David Okeyo may be shown, since anyone could copy them from the site; Maina Erick's name and role; and Elleanor Ebagole's certificate, which Evans is to upload (brief, section 3)
  21. From George Omollo's corrections of 13 Dec 2026: IFTSA's logo, as a file from the client. The other four logos came on 14 Dec 2026; which organisations are sponsors, and the awards' date, were answered the same day, by Evans (brief, section 11)
  22. From KNDI's circular of 26 January 2024: that the client is content for Dr. David Okeyo's signature, KNDI's stamp and the four officials it names to be on the site. Answered on 14 Dec 2026, by Evans: yes, since it is an official document. The Treasurer's name was answered on 14 Dec 2026, by Evans: "Kiplagat", as on the site (brief, section 11)

## Progress log

One dated line per session: what was finished and what comes next.

- 2026-12-01: Spec and build plan written. Client confirmed as KENDSA; logo received and prepared as `docs/kendsa-logo.png`; two conference posters and their announcement texts received and recorded in spec section 7.2. No code yet. Next: Phase 0 and Phase 1.
- 2026-12-01: Kick-off review. Posters checked against spec section 7.2 and matched, apart from the hyphens in the theme; colour contrasts rechecked. Open questions moved to "Waiting on Evans or the client" and defaults to "Decisions made". Evans created the GitHub repository; it is public and empty. No code yet. Next: Phase 1.
- 2026-12-01: Phase 1 built and committed on Evans's machine: scaffold, tooling and npm scripts, content files, indexing switch, README and CI workflow. `npm run check` and `npm run test:e2e` pass and `npm audit` reports nothing. Not pushed yet, because Git is not signed in to GitHub, so CI has not run and the Vercel project does not exist. Next: Evans signs in, the push, the Vercel project, then Phase 2.
- 2026-12-01: Phase 1 pushed over SSH, which was already signed in to GitHub as the repository's owner. Phase 2 built: design tokens, interface components, the site shell with dark mode, the style guide, stub pages and 24 end-to-end tests. Built without reference screenshots. Next: Phase 3.
- 2026-12-01: Phase 3 built: the data functions on sample data, the nine home page sections and the Services page, with 47 end-to-end tests passing. The design review with the client has not happened: it needs the Vercel address and Evans. Next: Phase 4.
- 2026-12-01: Phase 4 built without a database: both migrations, the migration and seed scripts, real queries behind the data functions, the notices list, notice pages and Downloads. 145 unit tests and 83 end-to-end tests pass. The SQL has run against PGlite only. Not done: the Evans tasks, so nothing has run against Neon. Next: Phase 5.
- 2026-12-01: Phase 5 built: About Us, Contact Us, Search, and the not-found and error pages. 153 unit tests and 117 end-to-end tests pass, including search and navigation with JavaScript off. Next: Phase 6.
- 2026-12-01: Phase 6 built: metadata, share images, structured data, sitemap, the analytics rule, response headers, and axe on every route in both themes with no serious or critical issue. 169 unit tests and 147 end-to-end tests pass; `npm audit` reports nothing. Lighthouse 13.6 on a phone profile, against the production build on this machine: Home 99 Performance, 100 Accessibility, 100 Best Practices, 61 SEO (LCP 0.9 s, CLS 0); News listing 100, 100, 100, 69 (LCP 0.8 s, CLS 0); the call for abstracts notice 100, 100, 100, 69 (LCP 0.9 s, CLS 0). SEO is under its target of 95 for two reasons only: every page is marked noindex until launch, by design, and the home page has no description because the client has not supplied one. Every other SEO check passes. Next: Phase 7.
- 2026-12-01: Phases 7 to 9, the parts that need no account: Cloudinary fallback, a test that follows every link, the walk-through of 14 pages at 360px, 768px and 1280px in both themes (one fault found and fixed, on the About Us leadership cards), and a draft of `docs/CLIENT_GUIDE.md`. 172 unit tests and 148 end-to-end tests pass. The code for Phases 1 to 6 is complete. Nothing has been deployed, no database or Cloudinary account exists, the client has not reviewed anything, and 85 content placeholders remain. Next: Evans creates the Vercel project and the database, then the design review.
- 2026-12-01: On Evans's instruction, draft wording replaced every text placeholder on Home, About Us, Services, the footer and the page descriptions, marked with `draft()`. `npm run content:check` now reports 6 placeholder photos and 108 drafts the client has not approved. Nothing was invented about people, numbers, dates of founding, addresses or legal status. Next: Evans creates the Vercel project and the database, then the design review.
- 2026-12-01: On Evans's instruction, built the admin dashboard (spec section 15): sign-in, notices, downloads and categories, an editor for all six content documents, and change of password. The public pages now read their content through the data layer, so a save shows at once. Added migration 003, a local database for development and tests, and `npm run admin:create`. 244 unit tests and 210 end-to-end tests pass, including the dashboard at 360px and axe on every admin page in both themes. Not done: nothing has run against Neon, no officer has an account on a real database, and the client guide is an untested draft. Next: Evans creates the Vercel project and the database, then makes the officers' accounts.
- 2026-12-02: Added sign-in by username or email address (migration 004), and an optional local-only account from `.env.local`. 250 unit tests pass. Next: Evans creates the Vercel project and the database, then makes the officers' accounts with `npm run admin:create`.
- 2026-12-05: The client's material of 3 Dec 2026 went in from `docs/CONTENT_BRIEF.md`: spec version 1.4 (the brief's section 12), the content files, and the types and schema for the new parts of About Us. On Evans's instruction no page or component was changed, so the timeline, the roles, the committees and the partners are in the content and the dashboard but not on the About Us page yet. 260 unit tests pass. 210 end-to-end tests pass and 2 are skipped on purpose: the History link, and links to other sites, which the content no longer holds. `npm run content:check` reports 10 placeholders and 42 drafts. Evans created the Vercel project and the Neon database the same day, the four migrations were applied on his word, and he had the work pushed. Checked on https://kendsa-website.vercel.app: it shows the client's content, lists the two conference notices from the database and no sample rows, sends `/admin` to the sign-in page, and keeps search engines out. Next: an officer's account with `npm run admin:create`, Evans's go-ahead for the page changes listed under "Waiting on Evans or the client", and the client's answers to the brief's 15 questions.
- 2026-12-05: Later the same day: Evans made his dashboard account on the live database and set the function region to Frankfurt. Site search now covers the text of the pages. The three home page photos are in from Cloudinary (account `da6qvj8c`). 263 unit tests pass, 210 end-to-end tests pass and 2 are skipped on purpose. `npm run content:check` reports 7 placeholders and 44 drafts. The two posters are on their notices in the live database. Next: the client's permission for the photos, Evans's go-ahead for the page changes, and the brief's 15 questions.
- 2026-12-05: New look, on Evans's instruction and from a design made in Google Stitch ("Editorial Bento & Deep Green"): a floating header that stays in view, deep green opening sections, headings in Plus Jakarta Sans, rounder shapes, and a services grid that leads with one large card. Spec version 1.5. The pages, their sections and the client's wording are unchanged. Viewed at 360px, 768px, 1024px and 1280px in both themes. 267 unit tests pass, 210 end-to-end tests pass, with the accessibility checks in both themes, and 2 are skipped on purpose. `npm run content:check` still reports 7 placeholders and 44 drafts. Next: the client's view of the new look at the design review, its permission for the photos, Evans's go-ahead for the three page changes still waiting, and the brief's 15 questions.
- 2026-12-05: The inner pages took the new look, and About Us gained the client's history timeline, leadership structure, standing committees and partners, after Evans asked about the other pages and their content. Contact Us is ready for one column and for social media links. Site search covers the new parts of About Us. 267 unit tests pass, 212 end-to-end tests pass and 1 is skipped on purpose: links to other sites, which the content does not hold yet. Evans then said that KENDSA has no physical office, so the address to visit and the map are gone from the footer and Contact Us. `npm run content:check` now reports 4 placeholders and 44 drafts. Next: the client's view of the new look, its permission for the photos, whether it has a postal address, and the brief's other questions.
- 2026-12-05: Evans did not like the inner pages as restyled, so each was drawn in Google Stitch (project "KENDSA website redesign") and rebuilt to match: About Us, What We Do, News & Notices, a single notice, Downloads, Contact Us and Search. Only the layouts came from Stitch: the wording, entries and photos are still the client's, and no page or section was added. Contact Us opens with a draft line, "We would love to hear from you." Viewed at 360px, 768px and 1280px in both themes. 274 unit tests pass, 212 end-to-end tests pass and 1 is skipped on purpose: links to other sites, which the content does not hold yet. `npm run content:check` reports 4 placeholders and 45 drafts. Evans said to deploy without asking, so this went to `main`. Next: the client's view of the new look, its permission for the photos, whether it has a postal address, and the brief's other questions.
- 2026-12-05: Evans said the client permits the photos to be published (brief, question 14), and sent a checklist for the interface: reused parts, and loading, empty and failed states. An audit against it added a state card for pages and lists with nothing to show, an icon tile, label tones and a loading outline, all in the style guide (spec version 1.6). The not-found page and the empty Downloads page were drawn in Stitch first. The dashboard now shows an outline while a page is fetched, a turning mark on a form's button, and its own error card. No page, form or dependency was added. Viewed at 360px and 1280px in both themes. 286 unit tests pass, 212 end-to-end tests pass and 1 is skipped on purpose. `npm run content:check` reports 4 placeholders and 45 drafts. Next: the client's view of the new look, whether it has a postal address, any photographer credit, and the brief's other questions.
- 2026-12-06: Evans uploaded eight photos to Cloudinary: four of the 3rd conference and four of the 2nd. Each set is with its event in the History timeline on About Us, in a photo grid that Stitch drew first. An event now takes up to four photos (spec version 1.7). The photo grid is in the style guide. Viewed at 360px, 768px and 1280px in both themes. 291 unit tests pass, 212 end-to-end tests pass and 1 is skipped on purpose. `npm run content:check` reports 4 placeholders and 53 drafts: the eight new ones are the descriptions of the photos. Next: the client's word that its permission covers these photos, its view of the new look, whether it has a postal address, any photographer credit, and the brief's other questions.
- 2026-12-06: Evans sent the client's registration poster for the 2027 conference. It is the client's third conference notice (spec version 1.8, section 7.2): the dates and fees are in the text, as lists that fit a phone, and the payment details stay on the poster. The poster is in `docs/client-material/`. Migration 005 adds the notice and is not run on the live database yet. 291 unit tests pass, 217 end-to-end tests pass and 1 is skipped on purpose. Next, from Evans: his word to run the migration on the live database, and the poster uploaded to Cloudinary so that it can be attached.
- 2026-12-06: Evans uploaded four photos of KNDI's 6th International Nutrition and Dietetics Scientific Conference at Kisii University. The History timeline on About Us has a new entry for it, with the photos. Its date is a placeholder until Evans gives it. Viewed at 360px and 1280px in both themes. 291 unit tests pass, 217 end-to-end tests pass and 1 is skipped on purpose. `npm run content:check` reports 5 placeholders and 57 drafts: the new ones are the date and the four descriptions of the photos. Still waiting: the date of that conference, and migration 005 on the live database for the registration notice.
- 2026-12-06: Evans uploaded one photo, `IMG_3304`, as a photo of the 1st conference (8 March 2024, University of Nairobi, Upper Kabete Campus). It is on that entry in the History timeline. Its file number and its stage match the photos of the 2nd conference, so Evans is asked to confirm the event. The file is 848px wide.
- 2026-12-06: The home page's large "Annual Scientific Conference" card shows the theme poster of the 2027 conference, whole, as Evans asked and as Stitch drew it. A service can now carry a poster or photo (spec version 1.9), which the dashboard's Services form also offers. Viewed at 360px, 768px, 1024px and 1280px in both themes. 295 unit tests pass, 218 end-to-end tests pass and 1 is skipped on purpose.
- 2026-12-06: About Us names two office holders, from the biographies Evans supplied: the Treasurer, with a portrait, and the Secretary for Public Relations and Media Affairs, Elaine Kagai. Each biography opens in place under "Read biography", as Stitch drew it (spec version 1.10). Site search finds a holder's name and biography. The office holder block is in the style guide. Viewed at 360px, 768px and 1280px in both themes. 301 unit tests pass, 219 end-to-end tests pass and 1 is skipped on purpose. Still needed: the Treasurer's name and the end of the Treasurer's biography.
- 2026-12-06: Evans gave the Treasurer's name, Stephen Arnold Kiplagat. It replaces the placeholder on his card on About Us. Still needed: the end of his biography's last sentence.
- 2026-12-06: The office holders' portraits are at the top of their cards, as Evans asked and as Stitch redrew the section. Elaine Kagai's card has her portrait. The Treasurer's biography has the three further parts Evans sent. Viewed at 360px, 768px and 1280px in both themes. 302 unit tests pass, 219 end-to-end tests pass and 1 is skipped on purpose.
- 2026-12-06: Evans uploaded George Omollo's portrait and pointed to his profile in the project folder. The President's card on About Us shows him, with the profile word for word behind "Read biography". The profile says the KNDI conference at Kisii University was in 2026, so the timeline entry gives that year in place of its placeholder.
- 2026-12-06: Went through the five documents Evans put in the project folder. The History timeline has two new entries, for KNDI's letter of no objection (10 July 2024) and the registration under the Societies Act (7 November 2024). The documents are in `docs/client-private/`, out of the public repository. The brief records what each one says, what is used and what differs from the client's other material.
- 2026-12-09: Evans sent the Organizing Secretary's profile and portrait in a chat with Claude on claude.ai. Joan Wawira Muchiri is named on her card on About Us, with the profile word for word behind "Read biography", but for the association's name in her opening sentence ("Decisions made", 9 Dec 2026). Site search finds her name. Her card has no photo until Evans uploads the portrait to Cloudinary. The work was done outside Claude Code, on a machine that cannot reach Google Fonts: lint, typecheck and the 302 unit tests pass, and the card was viewed at 360px, 768px and 1280px in both themes on a development server with stand-in fonts. The production build is left to CI, and the end-to-end tests were not run.
- 2026-12-09: Evans uploaded the Organizing Secretary's portrait to Cloudinary, and it is on her card on About Us. It was matched to the photo he sent by its shape and colours, not by sight, and Cloudinary's pictures cannot be loaded where this was prepared, so the card was viewed with a plain block in the portrait's place: Evans to check the portrait on the preview.
- 2026-12-09: Evans sent Njoroge Hilda's biography and portrait in the same chat. About Us has a seventh card in the leadership structure, Personal Secretary to the President, with her portrait and her biography word for word behind "Read biography". The post is not among the client's six roles and the line on what it does is a draft, so both wait for the client. Site search finds her name. As before, the portrait was matched by shape and colours and seen only as a plain block: Evans to check it on the preview.
- 2026-12-09: Evans sent Ivy Njeri Njoroge's biography and portrait in the same chat. The Vice President's card on About Us shows her, with the biography word for word behind "Read biography" and none of the contact details from the head of her document. Three points in it wait for the client ("Waiting on Evans or the client", item 5). Site search finds her name. The portrait was matched by size and colours and seen only as a plain block. Five of the six roles in the client's structure now name their holder: the Secretary General is left.
- 2026-12-09: Evans uploaded two photos of the 2024 gala dinner. They are on its entry in the History timeline, the second as an upright copy because his upload is on its side. Both are screenshots of modest quality, and more may come: an event shows up to four. The photos were matched by shape and colours and seen in the grid only as plain blocks: Evans to check them on the preview.
- 2026-12-09: Evans uploaded a photo of the 54th Session of the Codex Committee on Food Hygiene. It is on that entry in the History timeline. It is small, and whether it may be published is the client's to confirm.
- 2026-12-09: Evans sent the client's registration form for the 2027 conference and chose the home page's highlight for it. The highlight announces registration, with a button that opens the form in a new tab (spec version 1.11). Its wording is a draft, and its last sentence needs changing after 28 December 2026.
- 2026-12-09: The migration tests no longer time out on CI: they have thirty seconds each. CI had been failing on them about one run in four on `main`.
- 2026-12-09: On Evans's word that only certificate numbers go on the site from official documents, the timeline's entry for KNDI's letter of no objection is taken out. The registration number stays in the entry for 7 Nov 2024. The brief records the two documents he sent and what they add to the question of the 1st conference's theme.
- 2026-12-09: About Us has a new part in draft, "How It Began", after "Why It Exists": four short paragraphs on how the association began, drawn from the client's "History of KENDSA" text and kept to what its other material also says. It was prepared outside Claude Code, on the branch `history-text`, for Evans to approve before it joins `main`. Lint, typecheck and the 302 unit tests pass, and the part was viewed at 360px, 768px and 1280px in both themes on a development server with stand-in fonts. The production build is left to CI, and the end-to-end tests were not run: their list of the headings on About Us has the new one. The content check counts 5 placeholders and 76 drafts.
- 2026-12-13: The Partners part of About Us shows the 18 logos Evans sent: three for partners already listed and 15 for new ones, named as their logos name them. Partners with a logo come first, each logo on a white panel in both themes, and on a phone each partner is a row with its logo beside its name. What We Do still lists only the eight partners abroad. Prepared outside Claude Code, on the branch `partner-logos`, for Evans to approve before it joins `main`. Lint, typecheck and the 302 unit tests pass, and the part was viewed at 360px, 768px and 1280px in both themes on a development server with stand-in fonts. The production build is left to CI, and the end-to-end tests were not run. Next: the seven leadership certificates for What We Do, once Evans has uploaded them to Cloudinary.
- 2026-12-13: What We Do's Leadership Development shows seven certificates of appreciation, from the PDFs Evans uploaded to Cloudinary, each opening full size. An entry on What We Do can now carry pictures. Prepared outside Claude Code, on the branch `leadership-certificates`, for Evans to approve before it joins `main`. Lint, typecheck and the 302 unit tests pass, and the pictures were viewed at 360px, 768px and 1280px in both themes with local copies of the certificates. The production build is left to CI, and the end-to-end tests were not run. Next: Elleanor Ebagole's certificate, once uploaded.
- 2026-12-13: On the client's word, passed on by Evans, the four photos on the 2nd conference in the History timeline moved to the 1st conference, where they belong, the Food & Nutrition Symposium gained the three photos George Omollo sent and eight more Evans uploaded, with photos after the fourth under "More photos", and the timeline gained the Nutrition Academy Food and Nutrition Awards of 24 April 2026, with three photos. The 2nd conference has two photos George Omollo sent, which Evans uploaded. Prepared outside Claude Code, on the branch `conference-photos`, for Evans to approve before it joins `main`. Lint, typecheck and the 302 unit tests pass. The production build is left to CI.
- 2026-12-13: On the client's word, the 2nd conference's two photos in the History timeline gave way to four taken on the conference's days. Prepared outside Claude Code, on the branch `second-conference-photos`, for Evans to approve before it joins `main`. Lint, typecheck and the 303 unit tests pass. The production build is left to CI.
- 2026-12-13: On the client's corrections, the six photos misplaced on the Food & Nutrition Symposium moved to the Nutrition Academy Food and Nutrition Awards, a poster among them is off the site until the client places it, and About Us shows sponsors in a part of their own after the partners. On the branch `second-conference-photos`, for Evans to approve before it joins `main`. Lint, typecheck and the 303 unit tests pass. The production build is left to CI.
- 2026-12-13: KNDI's circular of 26 January 2024, which Evans sent with the words "Add it", is on the History timeline's entry for the launch, as a picture of each page that opens full size, and a timeline entry can now carry a document (spec version 1.16). On the branch `kndi-circular`, built on the client's corrections, for Evans to approve once the PDF is in Cloudinary and its pages are made. Lint, typecheck and the 310 unit tests pass. The production build is left to CI.
- 2026-12-14: On what the client meant, the seven photos and the poster are on the NDA gala of 7 February 2025, the poster first, and the gala shows its venue. The Nutrition Academy Food and Nutrition Awards keep their three photos and sit where the client pointed. On the branch `second-conference-photos`, for Evans to approve. Lint, typecheck and the 303 unit tests pass. The production build is left to CI.
- 2026-12-14: Evans uploaded KNDI's circular to Cloudinary, and Claude made a picture of each of its four pages there, with the IDs the content already names, so the circular shows on the History timeline's entry for the launch. Pull request 8 is for Evans to approve. Lint, typecheck and the 310 unit tests pass. The production build is left to CI.
- 2026-12-14: On Evans's answers, the sponsor Shalina has its full name, Shalina Healthcare Kenya Limited, the sponsors stand as they are, the 2026 awards are back after the 3rd conference now that their date is confirmed, and KNDI's circular is cleared to be shown. On the branch `client-answers-14-dec`, for Evans to approve. Lint, typecheck and the 310 unit tests pass. The production build is left to CI.
- 2026-12-14: Four more partner logos are on About Us (MUHUNSA, LMMU, the University of Karachi and ENDietS), leaving IFTSA's to come, Soy Afric is a sponsor, and Brian Murithi is named as the Secretary General with his biography and portrait. On the branch `partner-logos-14-dec`, for Evans to approve. Lint, typecheck and the 310 unit tests pass. The production build is left to CI.
- 2026-12-14: George Omollo sent five sponsor logos (Stanbic Bank, RUFORUM, TAGDev 2.0, CESAAM of Egerton University, Ministry of Health), each marked "Sponsor". Trimmed to their marks (JPEG, backdrop made white) and added to the sponsors on `partner-logos-14-dec`. Farmer's Choice was on Evans's list but George sent no logo for it, so it is not on the site yet. Pull request 10's Vercel preview fails because Neon's branch limit is reached, not because of the code: Evans is to delete old preview branches in Neon, then redeploy
- 2026-12-14: Evans sent `KENDSA_OFFICIALS_2024-2025.xlsx` and said yes to listing the 34 officials. About Us now ends with an "Officials 2024/2025" part (name, position, institution). The sheet's personal emails and phone numbers are not used or stored. Spelling and capitals were tidied, and "Election committee" is shown as "Elections Committee". Spec 1.17. On the branch `officials-2024-25`, for Evans to approve
- 2026-12-14: Evans sent who held the main offices in 2023/2024 to 2026/2027. About Us gains "Leadership by year" after the officials. Spec 1.18. The sheet and this list disagree in places with the certificates and biographies (spellings of Bret Mureithi, Brian Muriithi and Fidelis Siteiyan; the Secretary General of 2025/2026 given as two people): left as sent and put to the client in the content brief
- 2026-12-14: George Omollo said one more photo, a full lecture hall, is also of the 1st conference. Evans uploaded it to Cloudinary (`0d524a99-dd62-4154-8bc1-2329d80d65ea`) and it is the fifth photo of that entry, so it is under "More photos". Its description is a draft. On the branch `conference-1-photo`, for Evans to approve
- 2026-12-14: Evans sent IFTSA's logo (the IFT Student Association's, from a Google Images screenshot, with the Google Lens button cropped out). It is on the partner, so every partner now has a logo. On the branch `iftsa-logo`, for Evans to approve
- 2026-12-14: Evans sent the 1st conference's theme and sub-themes again ("Transforming Nutrition Education and Practice for Sustainable Health and Well-Being", five lines). They replace the placeholder on What We Do. The client's other documents give a different theme, so the brief still asks the client to confirm it. On the branch `conference-1-theme`, for Evans to approve
- 2026-12-14: seven more photos added to the 3rd conference at Kenyatta University (11 in all), sent by George Omollo and uploaded by Evans. The descriptions are generic until George describes them. On the branch `conference-3-photos`, for Evans to approve
- 2026-12-14: George Omollo asked for university and college logos under the partners. Evans sent them as Google Images screenshots. Eleven are on About Us (University of Nairobi, Egerton, Kenyatta, Chuka, KMTC, Karatina, Mount Kenya, KEMU, TUK, Machakos and the Nairobi National Polytechnic): the Google Lens button over a blank corner was removed, the artwork is as sent, and the partners have no line on what the partnership covers. Seven are held back because the Lens button or the screenshot's icons cover part of the logo itself (Kisii, Maseno, JKUAT, MMUST, Kabete National Polytechnic, Bumbe National Polytechnic, Kabarak): clean copies are needed. The Nutrition and Dietetics Academy's logo has not come. On the branch `university-logos`, for Evans to approve
- 2026-12-14: George Omollo asked for ten photos on the 6th International Nutrition and Dietetics Scientific Conference (KNDI's, at Kisii University). Evans uploaded them and they are on that entry after its four, with plain draft descriptions: nobody has described them yet, and they are in the order Cloudinary listed them. The entry now has 14, so the most photos an event can carry is 16, not 12 (spec 1.19). On the branch `conference-6-photos`, for Evans to approve
- 2026-12-14: Evans said to use the seven held-back logos as he sent them. Added Kisii (crest only, because the Lens button covered the K of its name), Maseno (the F of its motto is lost), JKUAT, Masinde Muliro, Bumbe, Kabete and Kabarak, with the button removed. Better files from the client would replace these. On the branch `more-university-logos`, for Evans to approve
- 2026-12-15: eight certificates of appreciation for webinar speakers (Aug 2025 to Jul 2026) added under Webinars and Professional Development on What We Do, oldest first. They came from George Omollo and Evans uploaded them to Cloudinary. No duplicates. On the branch `webinar-certificates`, for Evans to approve
- 2026-12-16: George Omollo asked for the Public Health standing committee and for each committee's National Officer under it. Added the Public Health committee (points are a placeholder until George says what it does) and a National Officer slot on each committee. Tara Wangui Njoroge, National Officer for Maternal, Infant and Child Nutrition, is the first, with her photo and biography. The other officers are to follow. On the branch `committee-officers`, for Evans to approve
- 2026-12-16: added the National Officers of three more standing committees, from George Omollo's Word and PDF files: Lavyne Nambuye Wasike (Lifestyle Diseases and HIV, no photo yet), Nicole Stacy Ojiambo (Nutrition Education, SCONE) and Daniel Mutua Muthui (Public Health), each with a biography that opens in place; portraits made in Cloudinary from the PDFs. All four committees now have an officer. On the branch `more-officers`, for Evans to approve
- 2026-12-16: George Omollo asked for a countdown to the conference on the home page, like the reference site's. Evans confirmed the dates, 3 and 4 March 2027. Added it to the callout strip: days, hours, minutes and seconds to the start of 3 March (00:00 Nairobi time, since no start time was given), a line while it runs, gone after 4 March. No content shape changed. On the branch `conference-countdown`
- 2026-12-17: George Omollo sent the ten roles of the Public Health standing committee and the postal address (P.O Box 43844-00100, Nairobi, Kenya - Kenyatta University). Both replace placeholders. No content shape changed. On the branch `public-health-roles-address`. He also asked for admin accounts for himself, Arnold and Elaine: Evans creates them with `npm run admin:create` (spec section 15)
- 2026-12-19: Evans connected kendsa.or.ke (Vercel DNS; main address https://www.kendsa.or.ke) and asked for search engine optimisation. The site already had titles, descriptions, canonical addresses, a sitemap, share images, breadcrumb and article data and the launch switch (spec section 11). Added `WebSite` data to the home page so results show "KENDSA" as the site name. Launch steps (ALLOW_INDEXING, Search Console) stay with Evans. On the branch `seo-website-schema`
- 2026-12-30: Evans asked for search engine optimisation. An audit of the live site found most of it in place. Added titles for search results on Home, About Us, What We Do and News (drafts), a shorter description for What We Do, `Event` data for the 2027 conference on its notice, and the postal address in the organisation data. Fixed the image named in every notice's article data, which was a 404. The site still tells search engines to stay out: Evans sets `ALLOW_INDEXING` to `true` on Vercel's Production environment and redeploys, then adds the site and its sitemap in Search Console.
