// What each content document holds, field by field (spec section 15.4). The
// admin dashboard draws its forms from this, and the server checks every save
// and every read against it, so the two can never disagree.
//
// The shapes match the types in types.ts. If a shape changes there, change it
// here in the same commit.

import type { Content, ContentKey } from "./types";

export type TextField = {
  kind: "text";
  label: string;
  help?: string;
  /** The most characters allowed. */
  max: number;
  required?: boolean;
  /** More than one line: the number of rows the box starts with. */
  rows?: number;
  /** Long text written in Markdown. */
  markdown?: boolean;
  /** A stricter form than plain text. */
  format?: "slug" | "email" | "image";
};

/** A site path, a full address, or a mailto: or tel: link. */
export type HrefField = {
  kind: "href";
  label: string;
  help?: string;
  required?: boolean;
};

export type ChoiceField = {
  kind: "choice";
  label: string;
  help?: string;
  options: { value: string; label: string }[];
};

export type ObjectField = {
  kind: "object";
  label: string;
  help?: string;
  fields: Record<string, Field>;
  /**
   * Set when the whole group can be switched off. The value is then null, or
   * the key is left out, whichever the type in types.ts expects.
   */
  optional?: { offValue: "null" | "missing"; switchLabel: string };
};

export type ListField = {
  kind: "list";
  label: string;
  help?: string;
  item: Field;
  /** What one entry is called, as in "Add a card". */
  itemName: string;
  min?: number;
  max: number;
  /** A key that must differ between entries, such as a service's slug. */
  uniqueBy?: string;
};

export type Field =
  TextField | HrefField | ChoiceField | ObjectField | ListField;

const HREF_HELP =
  "A page on this site, such as /about or /services#webinars, or a full address starting with https://";

const text = (
  label: string,
  max: number,
  options: Partial<Omit<TextField, "kind" | "label" | "max">> = {},
): TextField => ({ kind: "text", label, max, ...options });

const requiredText = (
  label: string,
  max: number,
  options: Partial<Omit<TextField, "kind" | "label" | "max">> = {},
): TextField => text(label, max, { ...options, required: true });

const markdown = (label: string, max: number, required = false): TextField =>
  text(label, max, {
    rows: 8,
    markdown: true,
    required,
    help: "Markdown: leave an empty line between paragraphs, start a list line with a hyphen, and write a link as [words](address).",
  });

const group = (
  label: string,
  fields: Record<string, Field>,
  options: Partial<Omit<ObjectField, "kind" | "label" | "fields">> = {},
): ObjectField => ({ kind: "object", label, fields, ...options });

const list = (
  label: string,
  itemName: string,
  item: Field,
  max: number,
  options: Partial<
    Omit<ListField, "kind" | "label" | "item" | "itemName" | "max">
  > = {},
): ListField => ({ kind: "list", label, itemName, item, max, ...options });

/** A link: the words shown, and where it goes. */
const link = (
  label: string,
  options: Partial<Omit<ObjectField, "kind" | "label" | "fields">> = {},
): ObjectField =>
  group(
    label,
    {
      label: requiredText("Words on the link", 60),
      href: { kind: "href", label: "Goes to", help: HREF_HELP, required: true },
    },
    options,
  );

/** A picture: where it is kept, and the words that describe it. */
const image = (
  label: string,
  options: Partial<Omit<ObjectField, "kind" | "label" | "fields">> = {},
): ObjectField =>
  group(
    label,
    {
      id: requiredText("Image", 300, {
        format: "image",
        help: "A Cloudinary public ID such as site/hero, a Cloudinary image address, or a path on this site such as /placeholders/hero.svg",
      }),
      alt: text("Description of the image", 200, {
        help: "Read aloud to people who cannot see the picture. Leave it empty when the picture is only decoration.",
      }),
    },
    options,
  );

const pageText = (label: string): ObjectField =>
  group(label, {
    title: requiredText("Title", 60, {
      help: "The heading of the page, and its name in the menu.",
    }),
    searchTitle: text("Name in search results", 60, {
      help: "Optional. Shown in search results and the browser tab in place of the title, with the short name after it. Use the words people search for.",
    }),
    intro: text("Introduction", 200, { help: "One line under the heading." }),
    description: text("Description for search engines", 300, {
      rows: 2,
      help: "One sentence. It shows in search results and when the page is shared.",
    }),
  });

export type DocumentSchema = {
  /** The document's name in the dashboard. */
  title: string;
  /** Where its content shows on the site. */
  description: string;
  field: Field;
};

export const contentSchema: Record<ContentKey, DocumentSchema> = {
  site: {
    title: "Organisation and contact details",
    description:
      "The name, tagline, phone, email, addresses and social media links. They show in the header, the footer and on Contact Us.",
    field: group("Organisation and contact details", {
      name: requiredText("Full name", 120),
      shortName: requiredText("Short name", 30, {
        help: "Shown beside the logo and at the end of each page's title.",
      }),
      tagline: text("Tagline", 120, { help: "One short line." }),
      description: text("Description", 300, {
        rows: 2,
        help: "One sentence. It shows in the footer and in search results.",
      }),
      phones: list(
        "Phone numbers",
        "phone number",
        requiredText("Phone number", 30, {
          help: "With the country code, such as +254 700 000 000.",
        }),
        2,
        { min: 1 },
      ),
      email: requiredText("Email address", 120, { format: "email" }),
      physicalAddress: list(
        "Physical address",
        "line",
        text("Line of the address", 120),
        6,
        {
          help: "One entry for each line. Leave it empty if there is no office.",
        },
      ),
      postalAddress: text("Postal address", 200),
      hours: text("Opening hours", 120),
      mapUrl: text("Google Maps link", 500, {
        help: "The address of the office on Google Maps, starting with https://. Leave it empty to hide the map.",
      }),
      mapImage: image("Picture of the map", {
        optional: { offValue: "missing", switchLabel: "Show a map" },
      }),
      socials: list(
        "Social media",
        "account",
        group("Account", {
          platform: {
            kind: "choice",
            label: "Platform",
            options: [
              { value: "facebook", label: "Facebook" },
              { value: "x", label: "X" },
              { value: "instagram", label: "Instagram" },
              { value: "linkedin", label: "LinkedIn" },
              { value: "youtube", label: "YouTube" },
              { value: "tiktok", label: "TikTok" },
            ],
          },
          href: {
            kind: "href",
            label: "Address of the profile",
            help: "The full address, starting with https://",
            required: true,
          },
        }),
        6,
        { uniqueBy: "platform" },
      ),
    }),
  },

  pages: {
    title: "Page titles and descriptions",
    description:
      "The heading, the line under it and the search engine description of each page.",
    field: group("Page titles and descriptions", {
      about: pageText("About Us"),
      services: pageText("Services"),
      news: pageText("News & Notices"),
      downloads: pageText("Downloads"),
      contact: pageText("Contact Us"),
      search: pageText("Search"),
    }),
  },

  home: {
    title: "Home page",
    description: "Every section of the home page, from top to bottom.",
    field: group("Home page", {
      hero: group("Top of the page", {
        headline: requiredText("Headline", 90, { help: "Up to 10 words." }),
        intro: text("Introduction", 300, {
          rows: 3,
          help: "Up to 40 words.",
        }),
        primary: link("First button"),
        secondary: link("Second button"),
        image: image("Photo"),
      }),
      band: group("Photo band", {
        lineOne: text("First line", 80),
        lineTwo: text("Second line", 80),
        image: image("Photo"),
      }),
      callout: group(
        "Announcement",
        {
          heading: requiredText("Heading", 90),
          text: text("Text", 300, { rows: 3 }),
          link: link("Button"),
        },
        {
          optional: { offValue: "null", switchLabel: "Show an announcement" },
          help: "A highlighted strip under the photo band, for something current such as a call for abstracts.",
        },
      ),
      servicesHeading: requiredText("Heading above the services", 80),
      trust: group("Three cards", {
        heading: requiredText("Heading", 80),
        cards: list(
          "Cards",
          "card",
          group("Card", {
            title: requiredText("Title", 60),
            text: text("Text", 200, { rows: 2 }),
            link: link("Button"),
          }),
          3,
        ),
      }),
      noticesHeading: requiredText("Heading above the latest notices", 80),
      featured: group(
        "Featured links",
        {
          heading: requiredText("Heading", 80),
          items: list(
            "Items",
            "item",
            group("Item", {
              label: text("Small label", 30),
              title: requiredText("Title", 80),
              subtitle: text("Line under the title", 120),
              text: text("Text", 240, { rows: 2 }),
              links: list("Links", "link", link("Link"), 3),
            }),
            3,
          ),
        },
        {
          optional: { offValue: "null", switchLabel: "Show featured links" },
        },
      ),
      values: group("Values", {
        heading: requiredText("Heading", 80),
        image: image("Photo"),
        caption: text("Words beside the photo", 120),
        cards: list(
          "Values",
          "value",
          group("Value", {
            title: requiredText("Title", 60),
            text: text("Text", 200, { rows: 2 }),
          }),
          4,
        ),
        link: link("Button"),
      }),
      cta: group("Invitation to get in touch", {
        heading: requiredText("Heading", 80),
        text: text("Text", 300, { rows: 2 }),
        buttonLabel: requiredText("Words on the email button", 40),
      }),
    }),
  },

  about: {
    title: "About Us page",
    description:
      "Who the association is, its vision and mission, its history, leadership structure, committees and partners. A part left empty is not shown.",
    field: group("About Us page", {
      intro: markdown("Who we are", 4000),
      sections: list(
        "Sections",
        "section",
        group("Section", {
          id: requiredText("Short name for links", 40, {
            format: "slug",
            help: 'Lower-case letters, numbers and hyphens. The section named "history" is linked from the menu.',
          }),
          heading: requiredText("Heading", 80),
          body: markdown("Text", 8000),
        }),
        6,
        {
          uniqueBy: "id",
          help: "Parts written as text, such as Why It Exists.",
        },
      ),
      functions: list("Functions", "function", text("Function", 240), 12, {
        help: "A numbered list of what the association does.",
      }),
      statements: group("Vision, mission and goal", {
        vision: text("Vision", 400, { rows: 2 }),
        mission: text("Mission", 400, { rows: 2 }),
        goal: text("Goal", 400, { rows: 2 }),
      }),
      values: list(
        "Core values",
        "value",
        group("Value", {
          label: requiredText("Value", 60),
          text: text("What it means", 240),
        }),
        8,
      ),
      events: list(
        "History timeline",
        "event",
        group("Event", {
          date: requiredText("Date", 40, {
            help: "As it should read, such as 8 Mar 2024, Mar 2024 or 2024.",
          }),
          title: requiredText("What happened", 140),
          detail: text("Detail", 300, {
            rows: 2,
            help: "The place, and a line about the event.",
          }),
          photos: list("Photos", "photo", image("Photo"), 16, {
            help: "Up to 16 photos of the event. The first four are laid out together, the first largest. Any more are under a button, More photos.",
          }),
          document: group(
            "Document",
            {
              title: requiredText("What the document is", 160, {
                help: "Shown above its pages. For example: KNDI's circular of 26 Jan 2024.",
              }),
              pages: list("Pages", "page", image("Page"), 12, {
                help: "A picture of each page, in order. Each is shown whole, under the photos, and opens full size, where it can be read. Upload a PDF to Cloudinary and use a picture of each page.",
              }),
            },
            {
              optional: {
                offValue: "missing",
                switchLabel: "Show a document",
              },
            },
          ),
        }),
        40,
        { help: "Oldest first." },
      ),
      roles: list(
        "Leadership structure",
        "role",
        group("Role", {
          title: requiredText("Role", 80),
          text: text("What the role does", 300, { rows: 2 }),
          holder: group(
            "Office holder",
            {
              name: requiredText("Name", 80),
              note: text("Line under the name", 120, {
                help: "Optional. For example, the person's other positions.",
              }),
              image: image("Photo", {
                optional: { offValue: "missing", switchLabel: "Show a photo" },
              }),
              bio: markdown("Biography", 6000),
            },
            {
              optional: {
                offValue: "missing",
                switchLabel: "Name the office holder",
              },
              help: "Name a person, and show their photo and biography, only with their agreement. The biography opens when a visitor chooses Read biography.",
            },
          ),
        }),
        12,
      ),
      committees: list(
        "Standing committees",
        "committee",
        group("Committee", {
          name: requiredText("Name", 80),
          points: list("What it does", "point", text("Point", 240), 10),
          officer: group(
            "National Officer",
            {
              name: requiredText("Name", 80),
              note: text("Line under the name", 120, {
                help: "Optional. For example, the person's position and year of service.",
              }),
              image: image("Photo", {
                optional: { offValue: "missing", switchLabel: "Show a photo" },
              }),
              bio: markdown("Biography", 6000),
            },
            {
              optional: {
                offValue: "missing",
                switchLabel: "Name the National Officer",
              },
              help: "Name a person, and show their photo and biography, only with their agreement. The biography opens when a visitor chooses Read biography.",
            },
          ),
        }),
        8,
      ),
      partners: list(
        "Partners",
        "partner",
        group("Partner", {
          name: requiredText("Partner", 120),
          text: text("What the partnership covers", 240, {
            help: "Optional. A partner with this line is also listed on What We Do, under Partnerships Across Borders.",
          }),
          logo: image("Logo", {
            optional: { offValue: "missing", switchLabel: "Show a logo" },
            help: "Shown on a white panel above the name. Partners with a logo come first on the page. The name is shown under the logo, so the description can stay empty.",
          }),
        }),
        40,
      ),
      sponsors: list(
        "Sponsors",
        "sponsor",
        group("Sponsor", {
          name: requiredText("Sponsor", 120),
          text: text("What the sponsorship covers", 240, {
            help: "Optional. One line, shown under the name.",
          }),
          logo: image("Logo", {
            optional: { offValue: "missing", switchLabel: "Show a logo" },
            help: "Shown on a white panel above the name. Sponsors with a logo come first on the page. The name is shown under the logo, so the description can stay empty.",
          }),
        }),
        40,
      ),
      officials: list(
        "Officials 2024/2025",
        "official",
        group("Official", {
          name: requiredText("Name", 80),
          position: requiredText("Position", 160),
          institution: requiredText("Institution", 120),
        }),
        60,
      ),
      leadershipHistory: list(
        "Leadership by year",
        "year",
        group("Year", {
          year: requiredText("Year", 20),
          officers: list(
            "Office holders",
            "office holder",
            group("Office holder", {
              name: requiredText("Name", 80),
              position: requiredText("Position", 160),
              institution: requiredText("Institution", 120),
            }),
            12,
          ),
        }),
        12,
      ),
    }),
  },

  services: {
    title: "Services",
    description:
      "The services on the Services page, in order. The first eight show on the home page, and all of them are in the menu.",
    field: list(
      "Services",
      "service",
      group("Service", {
        slug: requiredText("Short name for links", 60, {
          format: "slug",
          help: "Lower-case letters, numbers and hyphens, such as annual-conference. Links to this service use it, so do not change it once it is in use.",
        }),
        title: requiredText("Title", 60),
        summary: text("One-line summary", 160, {
          help: "Shown on the home page and in search results.",
        }),
        description: markdown("Description", 4000),
        points: list("Points", "point", text("Point", 200), 8, {
          help: "An optional list under the description.",
        }),
        link: link("Button", {
          optional: { offValue: "missing", switchLabel: "Show a button" },
        }),
        image: image("Poster or photo", {
          help: "Shown whole on the large first card of the home page, so it is seen only while this service is the first. A tall poster fits best.",
          optional: {
            offValue: "missing",
            switchLabel: "Show a poster or photo",
          },
        }),
        photos: list("Pictures", "picture", image("Picture"), 12, {
          help: "Optional pictures under the entry on What We Do, such as certificates. Each is shown whole and opens full size. An entry with three or more takes the full width of the page.",
        }),
      }),
      12,
      { min: 1, uniqueBy: "slug" },
    ),
  },

  footer: {
    title: "Footer",
    description:
      "The button, the three links under it, and the second list of links. The first list follows the pages.",
    field: group("Footer", {
      cta: link("Button", {
        optional: { offValue: "missing", switchLabel: "Show a button" },
      }),
      featuredLinks: list("Links under the button", "link", link("Link"), 3),
      second: group("Second list of links", {
        heading: requiredText("Heading", 40),
        links: list("Links", "link", link("Link"), 3),
      }),
    }),
  },
};

// ---------------------------------------------------------------------------
// Checking a value against a field.

export type FieldErrors = Record<string, string>;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// A path on this site, a Cloudinary image address, or a Cloudinary public ID.
const IMAGE =
  /^(\/(?!\/)[\w\-./%]+|https:\/\/res\.cloudinary\.com\/[\w\-./%,:]+|[\w-][\w\-./]*)$/;
// Never a javascript: or data: address.
const HREF = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;
// Characters that have no place in a web address.
const UNSAFE_IN_HREF = /[\s<>"'`\\\u0000-\u001f\u007f]/;
const MAX_HREF_LENGTH = 500;

/** True when an address is one the site will link to. */
export function isSafeHref(value: string): boolean {
  return (
    value.length <= MAX_HREF_LENGTH &&
    HREF.test(value) &&
    !UNSAFE_IN_HREF.test(value)
  );
}

function pathOf(path: string, key: string | number): string {
  return path === "" ? String(key) : `${path}.${key}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** True when a group that can be switched off has nothing in it. */
function isBlank(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.every(isBlank);
  if (isRecord(value)) return Object.values(value).every(isBlank);
  return false;
}

function cleanText(field: TextField, value: unknown): string {
  if (typeof value !== "string") return "";
  const tidy = value.replace(/\r\n?/g, "\n").replace(/\u0000/g, "");
  // A one-line field holds one line, whatever was pasted into it.
  return (field.rows ? tidy : tidy.replace(/\s*\n\s*/g, " ")).trim();
}

/**
 * Checks a value against a field. Returns a tidy copy that holds only what
 * the field describes, and writes any problem into `errors` under the path of
 * the field it belongs to, such as "trust.cards.0.title".
 */
function check(
  field: Field,
  value: unknown,
  path: string,
  errors: FieldErrors,
): unknown {
  switch (field.kind) {
    case "text": {
      const result = cleanText(field, value);
      if (result === "") {
        if (field.required) errors[path] = "This is needed.";
        return "";
      }
      if (result.length > field.max) {
        errors[path] =
          `This is ${result.length} characters long. The most is ${field.max}.`;
      } else if (field.format === "slug" && !SLUG.test(result)) {
        errors[path] =
          "Use lower-case letters, numbers and hyphens only, such as annual-conference.";
      } else if (field.format === "email" && !EMAIL.test(result)) {
        errors[path] = "This is not an email address.";
      } else if (field.format === "image" && !IMAGE.test(result)) {
        errors[path] =
          "Use a Cloudinary public ID, a Cloudinary image address, or a path that starts with /.";
      }
      return result;
    }

    case "href": {
      const result = typeof value === "string" ? value.trim() : "";
      if (result === "") {
        if (field.required) errors[path] = "This is needed.";
        return "";
      }
      if (!isSafeHref(result)) {
        errors[path] =
          "Use a page on this site, such as /about, or a full address starting with https://, mailto: or tel:.";
      }
      return result;
    }

    case "choice": {
      const allowed = field.options.map((option) => option.value);
      if (typeof value === "string" && allowed.includes(value)) return value;
      errors[path] = "Choose one from the list.";
      return allowed[0];
    }

    case "object": {
      if (field.optional && isBlank(value)) {
        return field.optional.offValue === "null" ? null : undefined;
      }
      const source = isRecord(value) ? value : {};
      const result: Record<string, unknown> = {};
      for (const [key, child] of Object.entries(field.fields)) {
        const cleaned = check(child, source[key], pathOf(path, key), errors);
        if (cleaned !== undefined) result[key] = cleaned;
      }
      return result;
    }

    case "list": {
      const source = Array.isArray(value) ? value : [];
      // An empty line in a list of plain lines is dropped, not reported. Each
      // entry keeps the position it was sent in, so that a problem is marked
      // on the right one in the form.
      const droppable = field.item.kind === "text" && !field.item.required;
      const kept: { value: unknown; index: number }[] = [];
      source.forEach((entry, index) => {
        if (droppable && isBlank(entry)) return;
        kept.push({
          value: check(field.item, entry, pathOf(path, index), errors),
          index,
        });
      });

      if (kept.length > field.max) {
        errors[path] =
          `There are ${kept.length} here. The most is ${field.max}.`;
      } else if (field.min !== undefined && kept.length < field.min) {
        errors[path] =
          field.min === 1
            ? `At least one ${field.itemName} is needed.`
            : `At least ${field.min} are needed.`;
      }

      const uniqueBy = field.uniqueBy;
      if (uniqueBy) {
        const seen = new Set<string>();
        for (const entry of kept) {
          const key = isRecord(entry.value)
            ? String(entry.value[uniqueBy])
            : "";
          if (key && seen.has(key)) {
            errors[pathOf(pathOf(path, entry.index), uniqueBy)] =
              "This is used by another entry. Each one must be different.";
          }
          seen.add(key);
        }
      }
      return kept.map((entry) => entry.value);
    }
  }
}

export type CheckResult<T> =
  { ok: true; value: T } | { ok: false; value: T; errors: FieldErrors };

/**
 * Checks one content document. The value that comes back holds only the
 * fields the schema describes, trimmed, so it is safe to store and to show.
 */
export function checkContent<K extends ContentKey>(
  key: K,
  value: unknown,
): CheckResult<Content[K]> {
  const errors: FieldErrors = {};
  const cleaned = check(
    contentSchema[key].field,
    value,
    "",
    errors,
  ) as Content[K];
  return Object.keys(errors).length === 0
    ? { ok: true, value: cleaned }
    : { ok: false, value: cleaned, errors };
}

/** An empty value for a field, for a new entry in a list. */
export function emptyValue(field: Field): unknown {
  switch (field.kind) {
    case "text":
    case "href":
      return "";
    case "choice":
      return field.options[0].value;
    case "list":
      return [];
    case "object":
      if (field.optional) {
        return field.optional.offValue === "null" ? null : undefined;
      }
      return emptyGroup(field);
  }
}

/** A group with every field empty, for a group that has just been switched on. */
export function emptyGroup(field: ObjectField): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(field.fields).map(([key, child]) => [
      key,
      emptyValue(child),
    ]),
  );
}
