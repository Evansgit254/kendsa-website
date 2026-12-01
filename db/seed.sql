-- Sample rows for testing a real database. Made by scripts/make-seed.mjs from
-- db/sample-data.ts: change that file and run the script, not this file.
--
-- Load it with `npm run db:seed -- --yes`, and only on Evans's say-so.
-- Every row is plainly a sample. Running it twice adds nothing the second time.
-- All of these rows must be deleted before launch.

insert into notices
  (slug, title, category, summary, body, attachment_url, attachment_label, published_at, is_published)
values
  ('sample-office-closure-dates', 'Sample notice: office closure dates', 'Notice', 'A sample notice with a summary. The summary shows in the list and in search results.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-11-24T10:00:00+03:00', true),
  ('sample-notice-with-a-table', 'Sample notice: a notice with a table', 'Notice', 'A sample notice that shows how a table looks.',
   $sample$This is sample text. It shows how a table looks in a notice and is not a statement by the association.

| Column one | Column two | Column three |
| - | - | - |
| Sample cell | Sample cell | Sample cell |
| Sample cell | Sample cell | Sample cell |

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-11-17T10:00:00+03:00', true),
  ('sample-notice-without-a-summary', 'Sample notice: a notice without a summary', 'Notice', null,
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-11-10T10:00:00+03:00', true),
  ('sample-notice-with-a-long-title', 'Sample notice: a notice with a long title, to show how a title that runs over several lines looks on a phone', 'Event', 'A sample notice with a long title.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-11-03T10:00:00+03:00', true),
  ('sample-notice-with-an-attachment', 'Sample notice: a notice with an attachment', 'Notice', 'A sample notice that has a document to download.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   '/downloads/sample-document.pdf', 'Download the sample document (PDF)', '2026-10-27T10:00:00+03:00', true),
  ('sample-event-notice', 'Sample notice: an event with a poster', 'Event', 'A sample notice whose attachment is an image, shown under the text.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   '/downloads/sample-poster.png', 'Sample poster', '2026-10-20T10:00:00+03:00', true),
  ('sample-notice-nine', 'Sample notice: number nine', 'Notice', 'A sample notice, here to fill the list.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-10-13T10:00:00+03:00', true),
  ('sample-notice-ten', 'Sample notice: number ten', 'Notice', 'A sample notice, here to fill the list.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-10-06T10:00:00+03:00', true),
  ('sample-notice-eleven', 'Sample notice: number eleven', 'Notice', 'A sample notice, here to fill the list.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-09-29T10:00:00+03:00', true),
  ('sample-notice-twelve', 'Sample notice: number twelve', 'Notice', 'A sample notice, here to fill the list.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-09-22T10:00:00+03:00', true),
  ('sample-notice-thirteen', 'Sample notice: number thirteen', 'Notice', 'A sample notice, here to fill the list.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-09-15T10:00:00+03:00', true),
  ('sample-unpublished-notice', 'Sample notice: not published', 'Notice', 'This sample row is not published, so the site never shows it.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2026-11-20T10:00:00+03:00', false),
  ('sample-future-notice', 'Sample notice: dated in the future', 'Notice', 'This sample row is dated far ahead, so the site does not show it.',
   $sample$This is sample text. It shows how a notice looks on the site and is not a statement by the association.

## A heading inside a notice

A notice is written in Markdown. It can hold paragraphs, lists, links, **bold** and *italics*.

- A list item
- Another list item

Replace this row with a real notice, or delete it.$sample$,
   null, null, '2099-01-01T10:00:00+03:00', true)
on conflict (slug) do nothing;

insert into download_categories (name, sort_order)
values
  ('Sample forms', 10),
  ('Sample guidelines', 20),
  ('Sample reports', 30),
  ('Sample templates', 40),
  ('Sample policies', 50),
  ('Sample category with nothing published', 60)
on conflict (name) do nothing;

insert into downloads
  (category_id, title, file_url, file_type, file_size_kb, sort_order, is_published)
select c.id, v.title, v.file_url, v.file_type::text, v.file_size_kb::integer, v.sort_order, v.is_published
from (
  values
    ('Sample forms', 'Sample document: a form', '/downloads/sample-document.pdf', 'PDF', 1, 10, true),
    ('Sample forms', 'Sample document: another form', '/downloads/sample-document.pdf', 'PDF', 1, 20, true),
    ('Sample forms', 'Sample document: a form with no file size', '/downloads/sample-document.pdf', 'PDF', null, 30, true),
    ('Sample guidelines', 'Sample document: a guideline', '/downloads/sample-document.pdf', 'PDF', 1, 40, true),
    ('Sample guidelines', 'Sample document: a guideline with no file type', '/downloads/sample-document.pdf', null, null, 50, true),
    ('Sample reports', 'Sample document: a report', '/downloads/sample-document.pdf', 'PDF', 1, 60, true),
    ('Sample templates', 'Sample document: a template', '/downloads/sample-document.pdf', 'PDF', 1, 70, true),
    ('Sample templates', 'Sample document: another template', '/downloads/sample-document.pdf', 'PDF', 1, 80, true),
    ('Sample policies', 'Sample document: a policy', '/downloads/sample-document.pdf', 'PDF', 1, 90, true),
    ('Sample category with nothing published', 'Sample document: not published', '/downloads/sample-document.pdf', 'PDF', 1, 100, false)
) as v (category, title, file_url, file_type, file_size_kb, sort_order, is_published)
join download_categories c on c.name = v.category
where not exists (
  select 1 from downloads d where d.category_id = c.id and d.title = v.title
)
order by v.sort_order;
