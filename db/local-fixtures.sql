-- For a new local database only (spec section 15.6), after the sample rows.
--
-- The migrations date the three conference notices at the moment they run.
-- Here they are given the dates they have in db/sample-data.ts, so that the local
-- database and the sample data show the same thing, whatever day it is.

update notices set published_at = '2026-12-01T09:00:00+03:00'
where slug = 'call-for-abstracts-2027';

update notices set published_at = '2026-12-01T08:59:00+03:00'
where slug = 'conference-theme-2027';

update notices set published_at = '2026-12-05T09:00:00+03:00'
where slug = 'conference-registration-2027';
