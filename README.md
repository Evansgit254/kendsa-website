# KENDSA website

The website of the Kenya Nutrition and Dietetics Students Association (KENDSA): six pages, with
news and notices, documents to download, site search and a dark mode.

It is built with Next.js, Tailwind CSS, a Neon Postgres database and Cloudinary, and hosted on
Vercel. The site is under construction and is hidden from search engines until launch.

## Run it

You need Node.js 22 and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

No set-up is needed to run the site. To set environment variables, copy `.env.example` to
`.env.local` and fill in the values there. `.env.local` is never committed.

## Commands

| Command | Does |
| - | - |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run check` | Lint, typecheck, unit tests and production build. Run it before every commit |
| `npm run lint` | ESLint, and a Prettier formatting check |
| `npm run format` | Formats the code with Prettier |
| `npm run typecheck` | Generates the route types, then runs TypeScript |
| `npm test` | Unit tests, with Vitest |
| `npm run test:e2e` | End-to-end tests, with Playwright, against a production build on port 3100 |
| `npm run content:check` | Lists the drafts the client has not approved and the content it has not supplied. Must pass before launch |
| `npm run db:migrate` | Applies new SQL files in `db/migrations/` to the database in `.env.local` |
| `npm run db:seed -- --yes` | Loads sample notices and downloads into that database. They must be deleted before launch |

The first time you run the end-to-end tests, download their browser with
`npx playwright install chromium`.

## Where things are

| Path | Holds |
| - | - |
| `src/app/` | Pages and routes |
| `src/components/` | Layout, home page and interface components |
| `src/content/` | All of the client's wording, links and image IDs |
| `src/lib/` | Helpers. `src/lib/data/` is the only code that talks to the database |
| `db/` | Database migrations and sample data |
| `scripts/` | The scripts behind the npm commands |
| `tests/` | Unit and end-to-end tests |
| `docs/PROJECT_SPEC.md` | What the site is and how it should behave |
| `docs/BUILD_PLAN.md` | The order of work, decisions made and the progress log |
| `CLAUDE.md` | The rules every change follows |

## Database

Notices and downloads live in a Neon Postgres database. Without one, the site shows the sample rows
in `db/sample-data.ts`, so it runs and builds with no set-up.

To use a real database, put its two connection strings in `.env.local` (see `.env.example`), then
run `npm run db:migrate`. The first migration creates the tables. The second adds the client's two
conference notices.

A schema change is a new numbered SQL file in `db/migrations/`. Each file runs once.

`db/seed.sql` holds sample rows for testing. It is made from `db/sample-data.ts` by
`node scripts/make-seed.mjs`, so change the sample rows there. To remove the sample rows from a
database, run this in the Neon console's SQL editor:

```sql
delete from notices where title like 'Sample notice:%';
delete from downloads where title like 'Sample document:%';
delete from download_categories where name like 'Sample %';
```

The unit tests run the migrations, the seed file and every query against PGlite, a Postgres that
runs inside the test process, so the SQL is checked without a database server.

## Text that is not the client's yet

Most of the wording in `src/content/` is a draft, written so that the pages can be reviewed as a
whole. Each draft is wrapped in `draft()` and shows on the site as written. When the client approves
a line, take the wrapper off. When the client sends its own wording, replace the whole call.

A draft never gives a person's name, a number, a date, an address or a legal status. Lines such as
"Name to be confirmed" stand in for those until the client supplies them.

Anything with no draft is written as `[[TODO: what is needed]]`, and photos the client has not sent
point at `/placeholders`. `npm run content:check` lists every draft and placeholder.

## Deployment

The `main` branch deploys to Vercel. GitHub Actions runs `npm run check` on every push and pull
request.
