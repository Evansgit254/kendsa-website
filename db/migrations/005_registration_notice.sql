-- The client's third notice: the registration details of its 2027 conference
-- (spec section 7.2). The fees and the dates are from the client's poster.
--
-- It is dated the moment this file runs, so it lists first. The poster is
-- attached afterwards, once Evans has uploaded it to Cloudinary. The payment
-- details stay on the poster and are not typed here.

insert into notices (slug, title, category, summary, body, published_at, is_published)
values
(
  'conference-registration-2027',
  'Registration details: 4th Annual KENDSA Scientific Food and Nutrition Conference & Awards 2027',
  'Conference',
  'Registration fees for the conference at Kisii University on 3 and 4 March 2027. The early bird deadline is 28 December 2026.',
  $body$These are the registration details for the 4th Annual KENDSA Scientific Food and Nutrition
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
- Instagram: @KENDSA$body$,
  now(),
  true
)
on conflict (slug) do nothing;
