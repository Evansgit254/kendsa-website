// Writes db/seed.sql from the sample rows in db/sample-data.ts, so the two
// never drift apart. Run it after changing the sample rows:
//
//   node scripts/make-seed.mjs
//
// The three real conference notices are left out: they go in with migrations
// 002 and 005.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  sampleDownloadCategories,
  sampleDownloads,
  sampleNotices,
} from "../db/sample-data.ts";

const realSlugs = [
  "conference-theme-2027",
  "call-for-abstracts-2027",
  "conference-registration-2027",
];

const text = (value) =>
  value === null || value === undefined
    ? "null"
    : `'${String(value).replaceAll("'", "''")}'`;
const body = (value) => `$sample$${value}$sample$`;
const number = (value) => (value === null ? "null" : String(value));

const notices = sampleNotices
  .filter((row) => !realSlugs.includes(row.slug))
  .map(
    (row) =>
      `  (${text(row.slug)}, ${text(row.title)}, ${text(row.category)}, ${text(row.summary)},\n` +
      `   ${body(row.body)},\n` +
      `   ${text(row.attachment_url)}, ${text(row.attachment_label)}, ${text(row.published_at)}, ${row.is_published})`,
  );

const categories = sampleDownloadCategories.map(
  (row) => `  (${text(row.name)}, ${row.sort_order})`,
);

const categoryName = new Map(
  sampleDownloadCategories.map((row) => [row.id, row.name]),
);
const downloads = sampleDownloads.map(
  (row) =>
    `    (${text(categoryName.get(row.category_id))}, ${text(row.title)}, ${text(row.file_url)}, ${text(row.file_type)}, ${number(row.file_size_kb)}, ${row.sort_order}, ${row.is_published})`,
);

const sql = `-- Sample rows for testing a real database. Made by scripts/make-seed.mjs from
-- db/sample-data.ts: change that file and run the script, not this file.
--
-- Load it with \`npm run db:seed -- --yes\`, and only on Evans's say-so.
-- Every row is plainly a sample. Running it twice adds nothing the second time.
-- All of these rows must be deleted before launch.

insert into notices
  (slug, title, category, summary, body, attachment_url, attachment_label, published_at, is_published)
values
${notices.join(",\n")}
on conflict (slug) do nothing;

insert into download_categories (name, sort_order)
values
${categories.join(",\n")}
on conflict (name) do nothing;

insert into downloads
  (category_id, title, file_url, file_type, file_size_kb, sort_order, is_published)
select c.id, v.title, v.file_url, v.file_type::text, v.file_size_kb::integer, v.sort_order, v.is_published
from (
  values
${downloads.join(",\n")}
) as v (category, title, file_url, file_type, file_size_kb, sort_order, is_published)
join download_categories c on c.name = v.category
where not exists (
  select 1 from downloads d where d.category_id = c.id and d.title = v.title
)
order by v.sort_order;
`;

writeFileSync(fileURLToPath(new URL("../db/seed.sql", import.meta.url)), sql);
console.log("db/seed.sql written.");
