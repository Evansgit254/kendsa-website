# Updating the KENDSA website

> **Draft, not yet for the client.** This was written before the website was live, so the steps have
> been tried only on the developer's machine. Before it goes to KENDSA: follow each step once on the
> live website, add a screenshot where it says `[[SCREENSHOT: ...]]`, and fill in the
> `[[TODO: ...]]` lines.

This guide is for the KENDSA officers who look after the website. It covers everything you can
change yourselves: notices, documents, and the wording and pictures on every page. You do not need
to know how websites are built.

## Signing in

1. Go to `[[TODO: the address of the website]]/admin`.
2. Type your email address, or your username if you were given one, and your password. Then
   choose **Sign in**.
   `[[SCREENSHOT: the sign-in page]]`

Each officer has their own account. The developer makes it for you: there is no page to sign up on.
Do not share an account. When an officer leaves, tell the developer, who switches the account off.

You stay signed in on that computer for 7 days. On a shared computer, choose **Sign out** at the top
when you finish.

After five wrong passwords in a row, signing in is blocked for that account for 15 minutes.
Wait, then try again. If you have forgotten your password, ask the developer to set a new one.

To change your password, choose **Account** at the top. A good password is at least 12 characters:
a few unrelated words work well.

## What you see

`[[SCREENSHOT: the overview]]`

The bar at the top has five sections:

- **Overview**: how many notices and documents are on the website, and which parts of the page
  wording nobody has checked yet.
- **Notices**: everything on the News & Notices page.
- **Downloads**: everything on the Downloads page.
- **Page content**: the wording, links and pictures on the Home, About Us, Services and Contact Us
  pages, and in the footer.
- **Account**: your password.

**View site** opens the website in a new tab, so that you can see your change.

A change shows on the website as soon as you save it. There is no separate step to publish.

## Notices

### Add a notice

1. Choose **Notices**, then **Add a notice**.
2. Fill in the form:

   | Box | What to put in it |
   | - | - |
   | Title | The heading of the notice. |
   | Category | One word, such as Notice, Event or Conference. |
   | Date and time | The date the notice is from, in Kenyan time. It starts as now. |
   | Summary | One or two sentences that say what the notice is about. It shows in the list of notices and in search results. You can leave it empty, and the website uses the start of the text. |
   | Text | The notice itself. See "Writing the text" below. |
   | Published | Leave it unticked for now. |

3. Choose **Add notice**. The notice is saved but hidden.
4. Read it under **How the text looks**, which shows it as visitors will see it.
5. When you are happy, tick **Published** and choose **Save**. The notice is now on the website.
   `[[SCREENSHOT: the notice form with Published ticked]]`

To prepare a notice ahead of time, set **Date and time** to a time in the future and tick
**Published**. The website shows it by itself when that time comes. Until then the list marks it
"Scheduled".

### Writing the text

The **Text** box takes plain text with a few simple marks for headings, lists and links:

| To get | Type |
| - | - |
| A new paragraph | Leave an empty line between paragraphs |
| A heading | `## Important dates` |
| Bold text | `**Venue:** Kisii University` |
| A list with dots | Start each line with `- ` |
| A numbered list | Start each line with `1. `, `2. ` and so on |
| A link | `[the registration page](https://example.org/register)` |
| A quotation, set apart | Start the line with `> ` |

If it is easier, write the notice somewhere else first and paste it in. Paste from Word as plain
text, without its formatting.

### Attach a poster or a file

1. Sign in to Cloudinary and open the **Media Library**.
2. Open the folder called `downloads` and upload the poster or file.
3. Open the file you uploaded and copy its link.
   `[[SCREENSHOT: copying a file's link in Cloudinary]]`
4. On the notice's form, paste the link into **Link to the file**.
5. In **What the file is**, say what it is, for example "Call for abstracts poster". Visitors see
   this on the download button. For a picture, people who use a screen reader hear it in place of
   the picture, so make it say what the picture is.
6. Choose **Save**.

A picture (a JPG or PNG) is shown under the text of the notice as well as offered as a download.
Any other file, such as a PDF, is offered as a download only.

If the poster carries details that people must be able to read, such as dates, fees or how to pay,
put them in the text of the notice as well. Not everyone can read the words in a picture. When you
type an account or till number, check it against your own records twice.

### Change a notice

Choose **Notices**, choose the notice, change what you need, and choose **Save**. The notice keeps
its address on the website, so links that people have shared still work.

### Take down or delete a notice

To take a notice off the website, open it, untick **Published** and choose **Save**. It stays in
your list, marked "Hidden", and you can publish it again later.

To remove it for good, take it down first. Then, at the bottom of its page, tick **Yes, delete this
notice for good** and choose **Delete**. This cannot be undone.

## Documents on the Downloads page

Documents are grouped under headings, such as "Forms" or "Reports". A heading is called a category.

### Add a category

You only do this once for each heading.

1. Choose **Downloads** and go to **Categories**, lower down the page.
2. Type the heading in **Name of the new category**.
3. **Position** decides the order: the lowest number comes first. Use 10, 20, 30 and so on, so that
   you can fit a new one in between later.
4. Choose **Add category**.

A category with no published document does not show on the website.

### Add a document

1. Upload the file to the `downloads` folder in Cloudinary and copy its link, as for a poster above.
2. Choose **Downloads**, then **Add a document**.
3. Fill in the form:

   | Box | What to put in it |
   | - | - |
   | Title | The name visitors see, for example "Membership form 2027". |
   | Category | The heading the document sits under. |
   | Link to the file | The link you copied from Cloudinary. |
   | Kind of file | Such as PDF or DOCX. |
   | Size in KB | The size of the file, as a whole number. You can leave it empty. |
   | Position | A number. Documents are listed from the lowest to the highest within their category. |
   | Published | Tick it to show the document on the website. |

4. Choose **Add document**.

### Take down or delete a document

Open the document, untick **Published** and choose **Save**. To remove it for good, then tick
**Yes, delete this document for good** and choose **Delete**. The file itself stays in Cloudinary.

## The wording and pictures on the pages

Choose **Page content**. There are six parts:

| Part | What it holds |
| - | - |
| Organisation and contact details | The name, tagline, phone numbers, email address, addresses and social media links |
| Page titles and descriptions | The heading of each page, the line under it, and the sentence search engines show |
| Home page | Every section of the home page, from top to bottom |
| About Us page | Who the association is, its history, vision, mission, values and leaders |
| Services | The list of services |
| Footer | The button and the links at the foot of every page |

A part marked **Built-in draft** still shows the wording the website was built with, which the
developer drafted. Open each one, correct what is wrong, and save it.
`[[SCREENSHOT: the list of page content]]`

### Change a part

1. Choose the part.
2. Change the boxes you need. A box marked "(needed)" cannot be left empty.
3. Choose **Save**. The button stays at the bottom of the window as you scroll.

If something is wrong, nothing is saved. A message says how many boxes need attention, and each one
is marked with what is wrong. Correct them and save again.

### Lists

Some things are lists: the services, the cards on the home page, the leaders, the links in the
footer. For each entry there are three small buttons: the arrows move it up or down, and the bin
removes it. **Add** at the bottom of the list makes a new entry. Each list says how many entries it
can hold.
`[[SCREENSHOT: a list with its buttons]]`

### Links

A box called **Goes to** takes either:

- a page on this website, starting with `/`, such as `/about` or `/services#membership`
- a full address on another website, starting with `https://`

### Pictures

1. Upload the photo to Cloudinary. Use one that is at least 1600 pixels wide and that KENDSA has
   the right to publish. Ask anyone who can be recognised in it before it goes on the website.
2. Copy the photo's **public ID** from Cloudinary. It looks like `site/hero`.
   `[[SCREENSHOT: a photo's public ID in Cloudinary]]`
3. Paste it into the **Image** box.
4. In **Description of the image**, say what the photo shows. It is read aloud to people who cannot
   see it. Leave it empty only if the photo is decoration.
5. Choose **Save**.

### Sections you can switch off

The announcement on the home page, the featured links and some buttons have a tick box such as
**Show an announcement**. Untick it and save, and that section leaves the page. Your wording is not
kept, so copy it somewhere first if you will want it again.

## If something goes wrong

- **You cannot sign in.** Check the email address or username. After five wrong passwords, wait 15
  minutes.
  Otherwise ask the developer for a new password.
- **A change has not appeared.** Reload the page on the website. For a notice or a document, check
  that **Published** is ticked and that the date is not in the future.
- **A save is refused.** Read the message: it says which boxes need attention and why.
- **A picture shows as a plain block.** The public ID is not right. Copy it again from Cloudinary.
- **A PDF link does not open.** Tell the developer: a setting in Cloudinary may need switching on.
- **You changed or removed something by mistake.** Tell the developer what you changed and when.

## Who to contact

`[[TODO: the developer's name and contact details]]`

Until 15 March 2027, support covers anything on the website that does not work as agreed, and small
changes to text and images. After that date, ask the developer for a quote.
