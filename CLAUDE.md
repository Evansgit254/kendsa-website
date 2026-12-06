@AGENTS.md

# KENDSA website

A six-page website for the Kenya Nutrition and Dietetics Students Association (KENDSA), built by Evans
with Claude Code and hosted on Vercel. It follows the layout and features of a reference site,
kndi.institute. It is KENDSA's own site: the name, logo, wording, photos and documents are KENDSA's.

KENDSA is the client. KNDI, the Kenya Nutritionists and Dieticians Institute, owns the reference
site. They are different organisations with similar names, so check which one you mean every time.

The scope was fixed by a signed proposal (version 1.1, 30 November 2026) and is restated in the spec.

## Where things are

| Path | Use |
| - | - |
| `docs/PROJECT_SPEC.md` | What to build. Read the sections a task touches before writing code. |
| `docs/BUILD_PLAN.md` | Order of work, checklists and the progress log. Read it at the start of every session. |
| `docs/kendsa-logo.png` | The client's logo: 1024px, transparent background. Phase 2 copies it into `public/brand/`. |
| `docs/CONTENT_BRIEF.md` | The client's own material, mapped onto the content files: its wording, what is still a draft, what to confirm, and what must not go on the site. Read it before changing `src/content/`. |
| `docs/client-material/` | Posters the client supplied. They are the attachments for the notices in spec section 7.2. |
| `docs/client-private/` | Documents from the client that are sources for the content but are not public: profiles, the certificate of registration, KNDI's letter. Gitignored, because the GitHub repository is public. |
| `docs/reference/` | Screenshots of the reference site, for layout study only. Gitignored. |
| `node_modules/next/dist/docs/` | Next.js docs matching the installed version. Read before writing Next.js code. |

## How to work

1. Start each session by reading the progress log at the end of `docs/BUILD_PLAN.md`, then the phase in hand.
2. Do one phase per session, and only that phase.
3. Tick each task in the plan when it is finished, and commit as you go.
4. At **Stop and report**, stop. Say what was built, how to view it, and what Evans has to do or decide.
5. When the spec is silent, take the simplest option that fits the reference layout, write it under
   "Decisions made" in the plan, and carry on. Ask Evans first if the choice affects scope, cost,
   the client's branding, or anything under "Never" below.
6. Tasks marked **Evans** in the plan need a person: accounts, sign-ins, keys, client decisions.
   Give him exact steps and wait. Do not work around them.
7. End each session by adding one dated line to the progress log.

## Stack

- Next.js, latest stable from `create-next-app` (16.x when this was written): App Router, TypeScript, `src/` directory
- Tailwind CSS, with design tokens as CSS variables in `src/app/globals.css`
- Neon Postgres, added through the Vercel Marketplace and queried with `@neondatabase/serverless`. No ORM
- Cloudinary for photos, through `next-cloudinary`. Logos and icons live in `public/brand/`
- Vercel hosting. The `main` branch on GitHub deploys automatically
- npm, ESLint, Prettier, Vitest for unit tests, Playwright with axe for smoke and accessibility tests

Library APIs change. Check the installed version in `package.json` and read that version's docs
before using Next.js, Tailwind, Neon or Cloudinary APIs. Do not rely on memory for them.

## Commands

Phase 1 creates these scripts. Keep the names.

| Command | Does |
| - | - |
| `npm run dev` | Dev server on http://localhost:3000. Without `DATABASE_URL` it starts a local database first (spec section 15.6) |
| `npm run admin:create` | Makes an account for the admin dashboard, or resets its password. It asks for the password without showing it |
| `npm run check` | Lint, typecheck, unit tests and production build. Must pass before every commit |
| `npm run lint`, `npm run typecheck`, `npm test` | The parts of `check`, run separately |
| `npm run test:e2e` | Playwright smoke and accessibility tests. Run before every **Stop and report** from Phase 2 on |
| `npm run content:check` | Fails if a `[[TODO: ...]]` placeholder, a placeholder image or unapproved `draft()` wording is left in `src/content/` |
| `npm run db:migrate` | Applies new SQL files in `db/migrations/` |
| `npm run db:seed` | Loads sample notices and downloads. Only on Evans's say-so once a real database is connected |

## Layout

```text
src/app/(site)/          the public routes: /, about, services, news, news/page/[page], news/[slug],
                         downloads, contact, search, styleguide
src/app/admin/           the admin dashboard: login, overview, notices, downloads, content, account
src/components/layout/   top bar, header, navigation, mobile menu, quick links, breadcrumbs, footer, theme switch
src/components/home/     one component per home page section
src/components/ui/       button, container, section, cards, page header, prose, pagination, image wrapper
src/components/admin/    the dashboard's shell, form controls, forms and content editor
src/content/             the built-in page content: site, pages, home, services, about, footer; the
                         navigation builder, interface labels (ui), types, the schema of every field,
                         and the draft() marker
src/lib/data/            the only code that talks to the database: public reads, and admin.ts for the dashboard
src/lib/admin/           sign-in and sessions, form checks, and the dashboard's Server Actions
src/lib/                 database client, formatting, search engine helpers
db/migrations/           numbered SQL files
db/seed.sql              sample rows for a real database
db/sample-data.ts        fallback data when no database is connected
scripts/                 migrate, seed, content-check, admin-create, and the local database
tests/                   unit and end-to-end tests
public/brand/            logo and favicon sources
docs/                    spec, build plan, client guide
```

## Always

- Use Server Components by default. Add `"use client"` only where there is interaction: menus, the theme switch, the admin dashboard's forms, and the image wrapper if the library needs it.
- Read client-facing wording, links and image IDs with `getContent()` from `src/lib/data`. It returns what was saved in the admin dashboard, or the built-in version in `src/content/`. Components receive them as props.
- Start every admin page and every Server Action with `requireAdmin()` from `src/lib/admin/session.ts`, and check everything a form sends on the server.
- When a content shape changes, change `src/content/types.ts`, `src/content/schema.ts` and spec section 7 in the same commit.
- Take colours, fonts, spacing and radius from the design tokens. No hex colours in components.
- Reach the database only through `src/lib/data/`, with parameterised queries.
- Make every page work at 360px wide, in light and dark mode, and by keyboard alone.
- Give images `alt` text from content, or an empty `alt` when they are decorative.
- Write UI text and docs in British English: organisation, licence (noun), colour.
- Show dates as `4 Dec 2026`, in the Africa/Nairobi time zone.
- Write text the client has not supplied yet as `[[TODO: what is needed]]`, or as draft wording wrapped in `draft()` (spec section 7.3). Take the wrapper off only when Evans says the client has approved the line.

## Never

- Copy or paraphrase text from kndi.institute or any other site, or reuse its name, logo, photos, documents, CSS or code. It is a layout reference only.
- State facts about the client that Evans did not supply, except as `draft()` wording. That covers legal status, mandate, services, statistics, staff and testimonials. Even in a draft, never invent a person's name, a number, a date, an address, a legal status or a testimonial.
- Redraw, recolour or crop KENDSA's logo, or add effects to it.
- Type bank, M-Pesa or other payment details into code, content files or docs. They come only from the client's own text, entered by Evans.
- Build anything on the "Not included" list in spec section 3.2: forms for visitors, payments, registration, licence renewal, practitioner look-up, newsletter, extra pages. If a task seems to need one, stop and ask. The admin dashboard and its sign-in were added on 1 December 2026 (spec section 15). Do not add public sign-up, roles or file upload to it without asking.
- Put a real key, password or connection string anywhere except `.env.local`. That includes commits, log lines and chat messages. `.env.example` holds names only.
- Commit `.env*` files other than `.env.example`, or anything in `docs/reference/` or `docs/client-private/`. The GitHub repository is public.
- Add a UI kit, CMS, ORM or auth library. Add any other dependency only when the spec needs it, and say why in the commit message.
- Run `db:seed`, delete rows, or change the production database or Vercel settings unless Evans says so in that session.
- Force-push or rewrite history on `main`.

## Git

- `main` deploys to Vercel. Until launch, commit to `main`. After launch, every change goes through a branch and a pull request.
- One logical change per commit. Write the message in the imperative, under 72 characters: `Add services grid to home page`.
- Run `npm run check` before each commit. Push at the end of each phase.

## A task is done when

- It matches the spec section it implements
- `npm run check` passes
- It has been viewed at 360px, 768px and 1280px, in light and dark mode
- Its box is ticked in `docs/BUILD_PLAN.md`
