# KENDSA website

The website of the Kenya Nutrition and Dietetics Students Association (KENDSA): six pages, with
news and notices, documents to download, site search and a dark mode, and an admin dashboard where
the association's officers update all of it.

It is built with Next.js, Tailwind CSS, a Neon Postgres database and Cloudinary, and hosted on
Vercel. The site is under construction and is hidden from search engines until launch.

## Run it

You need Node.js 22 and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

No set-up is needed to run the site. With no database set up, `npm run dev` starts a local one on
this machine, keeps its data in the gitignored `.data/` folder, and loads the sample notices and
documents the first time. Delete `.data/` to start again from the samples.

To set environment variables, copy `.env.example` to `.env.local` and fill in the values there.
`.env.local` is never committed.

## Admin dashboard

Officers sign in at http://localhost:3000/admin and change notices, documents and the wording, links
and pictures of every page. A change shows on the site at once.

There is no sign-up page. Make an account from the terminal, while `npm run dev` is running:

```bash
npm run admin:create
```

It asks for an email address, a name, an optional username and a password of at least 12
characters, and does not show the password as you type. An officer signs in with the email address
or the username. Run it again with the same email address to set a new password. Against the real
database, it uses the connection string in `.env.local`.

For the local database only, you can instead set `LOCAL_ADMIN_EMAIL`, `LOCAL_ADMIN_USERNAME` and
`LOCAL_ADMIN_PASSWORD` in `.env.local`, and `npm run dev` makes that account when it starts. This
skips the rule on password length, so it is for your own machine and never for the live site.

Passwords are stored as salted scrypt hashes. A session is a random token in a cookie that scripts
cannot read and that is sent only to `/admin`; the database keeps only its hash. Sign-in is refused
for 15 minutes after five failed attempts for one account.

## Commands

| Command | Does |
| - | - |
| `npm run dev` | Dev server on http://localhost:3000, with a local database when none is set up |
| `npm run admin:create` | Makes an account for the admin dashboard, or resets its password |
| `npm run check` | Lint, typecheck, unit tests and production build. Run it before every commit |
| `npm run lint` | ESLint, and a Prettier formatting check |
| `npm run format` | Formats the code with Prettier |
| `npm run typecheck` | Generates the route types, then runs TypeScript |
| `npm test` | Unit tests, with Vitest |
| `npm run test:e2e` | End-to-end tests, with Playwright, against a production build on port 3100 and a throwaway local database |
| `npm run content:check` | Lists the drafts the client has not approved and the content it has not supplied. Must pass before launch |
| `npm run db:migrate` | Applies new SQL files in `db/migrations/` to the database in `.env.local` |
| `npm run db:seed -- --yes` | Loads sample notices and downloads into that database. They must be deleted before launch |

The first time you run the end-to-end tests, download their browser with
`npx playwright install chromium`.

## Where things are

| Path | Holds |
| - | - |
| `src/app/(site)/` | The public pages |
| `src/app/admin/` | The admin dashboard |
| `src/components/` | Layout, home page, interface and dashboard components |
| `src/content/` | The built-in wording, links and image IDs of every page, and the schema of each field |
| `src/lib/` | Helpers. `src/lib/data/` is the only code that talks to the database |
| `db/` | Database migrations and sample data |
| `scripts/` | The scripts behind the npm commands |
| `tests/` | Unit and end-to-end tests |
| `docs/PROJECT_SPEC.md` | What the site is and how it should behave |
| `docs/BUILD_PLAN.md` | The order of work, decisions made and the progress log |
| `CLAUDE.md` | The rules every change follows |

## Database

Notices, downloads, officers' accounts and the page content saved in the dashboard live in a Neon
Postgres database. `npm run build` on its own, as in CI, has no database: the site then shows the
sample rows in `db/sample-data.ts` and the built-in page content, and nobody can sign in.

To use a real database, put its two connection strings in `.env.local` (see `.env.example`), then
run `npm run db:migrate`. The first migration creates the tables. The second adds the client's two
conference notices. The third adds the dashboard's tables.

Page content is six documents: organisation details, page titles, home, about, services and footer.
A document that has not been saved in the dashboard comes from its file in `src/content/`.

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
point at `/placeholders`. `npm run content:check` lists every draft and placeholder in the files.

Once the client saves a part of the page content in the dashboard, the site shows what was saved
and no longer the file. The dashboard's overview lists the parts that are still the built-in draft.

## Deployment

The `main` branch deploys to Vercel. GitHub Actions runs `npm run check` on every push and pull
request.
