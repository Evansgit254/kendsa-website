# Updating the KENDSA website

> **Draft, not yet for the client.** This was written before the database and the Cloudinary account
> existed, so the steps have not been tried on the real screens. Before it goes to KENDSA: follow
> each step once, correct any button name that differs, add a screenshot where it says
> `[[SCREENSHOT: ...]]`, and fill in the two `[[TODO: ...]]` lines.

This guide is for the KENDSA officers who look after the website. It covers the things you can
change yourselves: notices, documents and photos. You do not need to know how websites are built.

## What you can change, and what you cannot

You can, at any time:

- add, edit or take down a notice on the News & Notices page
- add or take down a document on the Downloads page
- replace a photo with a newer one

Ask the developer for anything else, such as changing the wording on the Home, About Us, Services
or Contact Us pages, or changing the menu. Those are part of the website's code.

A change you make shows on the website within about 10 minutes. You do not need to do anything to
publish it. If it has not appeared after 15 minutes, read "If something goes wrong" below.

## What you need

- The sign-in for the database, where notices and documents are kept. It is called Neon.
  `[[TODO: how the client signs in, and who holds the sign-in]]`
- The sign-in for Cloudinary, where photos and files are stored.

Keep both sign-ins with one or two named officers, and hand them over when the officers change.

## Notices

### Add a notice

1. Sign in to Neon and open the KENDSA project.
2. Open **Tables** and choose the table called `notices`.
   `[[SCREENSHOT: the notices table]]`
3. Add a new row and fill in these boxes:

   | Box | What to put in it |
   | - | - |
   | `title` | The heading of the notice. |
   | `body` | The text of the notice. See "Writing the text of a notice" below. |
   | `summary` | One or two sentences that say what the notice is about. It shows in the list of notices and in search results. You can leave it empty, and the website will use the start of the text. |
   | `category` | A one-word label, such as `Notice`, `Event` or `Conference`. If you leave it empty it says `Notice`. |
   | `published_at` | The date and time the notice is from, written like this: `2027-01-10 09:00:00+03`. If you leave it empty it uses the moment you add the row. |
   | `is_published` | Leave this as `false` for now. |

   Leave every other box empty, and leave `slug` empty in particular. The website fills it in.

4. Save the row.
5. Read it through once more. When you are happy, change `is_published` to `true` and save. The
   notice now appears on the website within about 10 minutes.
   `[[SCREENSHOT: setting is_published to true]]`

To prepare a notice ahead of time, set `published_at` to a date in the future and set
`is_published` to `true`. The website shows it by itself when that date comes.

### Writing the text of a notice

The `body` box takes plain text with a few simple marks for headings, lists and links:

| To get | Type |
| - | - |
| A new paragraph | Leave an empty line between paragraphs |
| A heading | `## Important dates` |
| Bold text | `**Venue:** Kisii University` |
| A list with dots | Start each line with `- ` |
| A numbered list | Start each line with `1. `, `2. ` and so on |
| A link | `[the registration page](https://example.org/register)` |
| A quotation, set apart | Start the line with `> ` |

If it is easier, write the notice in a plain text editor first and paste it in. Do not paste from
Word with its formatting: paste as plain text.

### Attach a poster or a file to a notice

1. Sign in to Cloudinary and open the **Media Library**.
2. Open the folder called `downloads` and upload the poster or file.
3. Open the file you uploaded and copy its link (its URL).
   `[[SCREENSHOT: copying a file's link in Cloudinary]]`
4. In Neon, open the notice's row. Paste the link into `attachment_url`.
5. In `attachment_label`, say what the file is, for example `Call for abstracts poster`. Visitors
   see this on the download button. For a picture, people who use a screen reader hear it in place
   of the picture, so make it say what the picture is.
6. Save the row.

A picture (a JPG or PNG) is shown under the text of the notice as well as offered as a download.
Any other file, such as a PDF, is offered as a download only.

If the poster carries details that people must be able to read, such as dates, fees or how to pay,
put them in the text of the notice as well. Not everyone can read the words in a picture. When you
type an account or till number, check it against your own records twice.

### Edit a notice

Open its row in the `notices` table, change what you need, and save. Do not change `slug`: it is
the notice's address on the website, and links that people have shared would stop working.

### Take down a notice

Open its row, change `is_published` to `false`, and save. The notice leaves the website but stays
in the table, so you can bring it back. Please do not delete rows.

## Documents on the Downloads page

Documents are grouped under headings, such as "Forms" or "Reports". A heading is called a category.

### Add a category

You only do this once for each heading.

1. In Neon, open the table called `download_categories`.
2. Add a row. In `name`, type the heading. In `sort_order`, type a number: categories are listed
   from the lowest number to the highest. Use 10, 20, 30 and so on, so that you can fit a new one
   in between later.
3. Save the row.

A category with no published documents does not show on the website.

### Add a document

1. Upload the file to the `downloads` folder in Cloudinary and copy its link, as for a poster above.
2. In Neon, open the table called `downloads` and add a row:

   | Box | What to put in it |
   | - | - |
   | `category_id` | The category the document belongs under. |
   | `title` | The name visitors will see, for example `Membership form 2027`. |
   | `file_url` | The link you copied from Cloudinary. |
   | `file_type` | The kind of file, in capitals: `PDF`, `DOCX` or `XLSX`. |
   | `file_size_kb` | The size of the file in kilobytes, as a whole number. You can leave it empty. |
   | `sort_order` | A number. Documents are listed from the lowest to the highest within their category. |
   | `is_published` | `true` to show it, `false` to hide it. |

3. Save the row.

### Take down a document

Open its row in the `downloads` table, change `is_published` to `false`, and save.

## Replace a photo

The photos on the Home and About Us pages are stored in Cloudinary. To swap one for a newer photo
of the same thing, upload the new photo in place of the old one, keeping the same name, so that the
website picks it up without any other change.
`[[SCREENSHOT: replacing a photo in Cloudinary]]`

Use a photo that is at least 1600 pixels wide, and that KENDSA has the right to publish. Ask anyone
who can be recognised in it before it goes on the website.

To use a photo of something different, or to change the words that describe a photo, send the photo
to the developer.

## If something goes wrong

- **A change has not appeared after 15 minutes.** Check that `is_published` is `true` and that
  `published_at` is not in the future. Then reload the page.
- **Neon refuses to save a notice and mentions `slug`.** Empty the `slug` box and save again.
- **A PDF link does not open.** Tell the developer: a setting in Cloudinary may need switching on.
- **You changed or removed something by mistake.** Do not try to fix it by deleting rows. Tell the
  developer what you changed and when.

## Who to contact

`[[TODO: the developer's name and contact details]]`

Until 15 March 2027, support covers anything on the website that does not work as agreed, and small
changes to text and images. After that date, ask the developer for a quote.
