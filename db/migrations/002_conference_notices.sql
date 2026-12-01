-- The client's first two notices: the theme of its 2027 conference and the
-- call for abstracts (spec section 7.2). The texts are the client's own.
--
-- Each is dated the moment this file runs, with the theme one minute earlier
-- so that the call for abstracts lists first. If the client wants the dates
-- the announcements first went out, change published_at in the Neon console.
--
-- The posters are attached in Phase 7, also in the Neon console.

insert into notices (slug, title, category, summary, body, published_at, is_published)
values
(
  'conference-theme-2027',
  'Theme announced for the 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027',
  'Conference',
  'The theme of the 2027 conference is Nutrition in Transition. The conference is at Kisii University on 3 and 4 March 2027.',
  $body$The wait is over! The theme is here!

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
- Phone: 0733 973 038$body$,
  now() - interval '1 minute',
  true
),
(
  'call-for-abstracts-2027',
  'Call for abstracts: 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027',
  'Conference',
  'Abstracts are invited for the conference at Kisii University on 3 and 4 March 2027. The submission deadline is 30 January 2027.',
  $body$Do you have research, innovative ideas, or evidence-based insights that can shape the future of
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

Research. Innovate. Transform.$body$,
  now(),
  true
);
