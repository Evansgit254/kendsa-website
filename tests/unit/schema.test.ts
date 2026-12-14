import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { checkContent, emptyGroup, isSafeHref } from "@/content/schema";
import type { ObjectField } from "@/content/schema";
import { contentSchema } from "@/content/schema";

const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

describe("isSafeHref", () => {
  it("accepts site paths, web addresses and contact links", () => {
    for (const href of [
      "/about",
      "/services#membership",
      "#top",
      "https://example.org/page?x=1",
      "http://example.org",
      "mailto:someone@example.org",
      "tel:+254700000000",
    ]) {
      expect(isSafeHref(href), href).toBe(true);
    }
  });

  it("refuses anything that could run a script or leave the site unseen", () => {
    for (const href of [
      "javascript:alert(1)",
      "JavaScript:alert(1)",
      " javascript:alert(1)",
      "data:text/html,<script>alert(1)</script>",
      "vbscript:msgbox(1)",
      "//evil.example",
      "about",
      "https://example.org/a b",
      'https://example.org/"onmouseover="alert(1)',
      "https://example.org/<script>",
      `https://example.org/${"a".repeat(600)}`,
    ]) {
      expect(isSafeHref(href), href).toBe(false);
    }
  });
});

describe("checkContent", () => {
  it("trims text and keeps only the fields the schema describes", () => {
    const site = {
      ...copy(defaultContent.site),
      name: "  Example Association  ",
      isAdmin: true,
      socials: [
        {
          platform: "instagram",
          href: "https://www.instagram.com/example/",
          onclick: "alert(1)",
        },
      ],
    };
    const result = checkContent("site", site);
    expect(result.ok).toBe(true);
    expect(result.value.name).toBe("Example Association");
    expect(result.value).not.toHaveProperty("isAdmin");
    expect(result.value.socials[0]).toEqual({
      platform: "instagram",
      href: "https://www.instagram.com/example/",
    });
  });

  it("reports a missing field under its own path", () => {
    const home = copy(defaultContent.home);
    home.hero.headline = "   ";
    home.trust.cards[1].title = "";
    const result = checkContent("home", home);
    expect(result.ok).toBe(false);
    expect(result.ok ? {} : result.errors).toEqual({
      "hero.headline": "This is needed.",
      "trust.cards.1.title": "This is needed.",
    });
  });

  it("refuses a link that is not a safe address", () => {
    const home = copy(defaultContent.home);
    home.hero.primary.href = "javascript:alert(1)";
    const result = checkContent("home", home);
    expect(result.ok ? {} : result.errors).toHaveProperty("hero.primary.href");
  });

  it("refuses text over its limit and a list over its limit", () => {
    const home = copy(defaultContent.home);
    home.hero.headline = "a".repeat(91);
    home.trust.cards.push(home.trust.cards[0]);
    const result = checkContent("home", home);
    const errors = result.ok ? {} : result.errors;
    expect(errors["hero.headline"]).toContain("The most is 90");
    expect(errors["trust.cards"]).toContain("The most is 3");
  });

  it("keeps a section that is switched off as null", () => {
    const home = {
      ...copy(defaultContent.home),
      callout: null,
      featured: null,
    };
    const result = checkContent("home", home);
    expect(result.ok).toBe(true);
    expect(result.value.callout).toBeNull();
    expect(result.value.featured).toBeNull();
  });

  it("leaves out an optional button that is switched off", () => {
    const services = copy(defaultContent.services);
    delete services[0].link;
    const result = checkContent("services", services);
    expect(result.ok).toBe(true);
    expect(result.value[0]).not.toHaveProperty("link");
  });

  it("takes a service with or without a poster", () => {
    const services = copy(defaultContent.services);
    delete services[0].image;
    const without = checkContent("services", services);
    expect(without.ok).toBe(true);
    expect(without.value[0]).not.toHaveProperty("image");

    services[0].image = { id: "site/poster", alt: "The poster" };
    const withPoster = checkContent("services", services);
    expect(withPoster.ok).toBe(true);
    expect(withPoster.value[0].image).toEqual({
      id: "site/poster",
      alt: "The poster",
    });

    services[0].image = { id: "", alt: "The poster" };
    const empty = checkContent("services", services);
    expect(empty.ok).toBe(false);
    expect(empty.ok ? {} : empty.errors).toMatchObject({
      "0.image.id": "This is needed.",
    });
  });

  it("names an office holder only when a name is given", () => {
    const about = copy(defaultContent.about);
    const roles = about.roles ?? [];
    roles[0].holder = { name: "  " };
    roles[1].holder = {
      name: "An Example Person",
      image: { id: "site/example-person", alt: "" },
    };
    const result = checkContent("about", about);
    expect(result.ok).toBe(true);
    expect(result.value.roles?.[0]).not.toHaveProperty("holder");
    expect(result.value.roles?.[1].holder).toMatchObject({
      name: "An Example Person",
      image: { id: "site/example-person", alt: "" },
    });
  });

  it("takes a line and a biography for an office holder, and limits their length", () => {
    const about = copy(defaultContent.about);
    const roles = about.roles ?? [];
    roles[0].holder = {
      name: "An Example Person",
      note: "  Chair of an example committee ",
      bio: "#### Early years\n\nA line of the biography.",
    };
    const result = checkContent("about", about);
    expect(result.ok).toBe(true);
    expect(result.value.roles?.[0].holder).toMatchObject({
      name: "An Example Person",
      note: "Chair of an example committee",
      bio: "#### Early years\n\nA line of the biography.",
    });
    expect(result.value.roles?.[0].holder).not.toHaveProperty("image");

    roles[0].holder.bio = "x".repeat(6001);
    const tooLong = checkContent("about", about);
    expect(tooLong.ok ? {} : tooLong.errors).toHaveProperty(
      "roles.0.holder.bio",
    );
  });

  it("needs a date and a title for each event in the timeline", () => {
    const about = copy(defaultContent.about);
    about.events = [{ date: "", title: "", detail: "Somewhere" }];
    const result = checkContent("about", about);
    expect(result.ok ? {} : result.errors).toEqual({
      "events.0.date": "This is needed.",
      "events.0.title": "This is needed.",
    });
    expect(result.value.events?.[0].photos).toEqual([]);
  });

  it("takes up to 12 photos for an event, each with an image", () => {
    const about = copy(defaultContent.about);
    const photo = { id: "site/a-photo", alt: "" };
    about.events = [
      { date: "2024", title: "An event", photos: Array(12).fill(photo) },
    ];
    expect(checkContent("about", about).ok).toBe(true);

    about.events[0].photos = Array(13).fill(photo);
    const tooMany = checkContent("about", about);
    expect(tooMany.ok ? {} : tooMany.errors).toEqual({
      "events.0.photos": "There are 13 here. The most is 12.",
    });

    about.events[0].photos = [{ id: "", alt: "" }];
    const noImage = checkContent("about", about);
    expect(noImage.ok ? {} : noImage.errors).toEqual({
      "events.0.photos.0.id": "This is needed.",
    });
  });

  it("takes a document for an event: what it is, and up to 12 pages", () => {
    const about = copy(defaultContent.about);
    const page = { id: "site/a-page", alt: "" };
    about.events = [
      {
        date: "2024",
        title: "An event",
        document: { title: "A letter", pages: Array(12).fill(page) },
      },
    ];
    expect(checkContent("about", about).ok).toBe(true);

    about.events[0].document = { title: "", pages: Array(13).fill(page) };
    const wrong = checkContent("about", about);
    expect(wrong.ok ? {} : wrong.errors).toEqual({
      "events.0.document.title": "This is needed.",
      "events.0.document.pages": "There are 13 here. The most is 12.",
    });

    // An event without a document has none.
    about.events = [{ date: "2024", title: "An event" }];
    const none = checkContent("about", about);
    expect(none.ok).toBe(true);
    expect(none.value.events?.[0]).not.toHaveProperty("document");
  });

  it("allows four values on the home page, and no more", () => {
    const home = copy(defaultContent.home);
    expect(home.values.cards).toHaveLength(4);
    expect(checkContent("home", home).ok).toBe(true);
    home.values.cards.push({ title: "A fifth", text: "" });
    const result = checkContent("home", home);
    expect(result.ok ? {} : result.errors).toHaveProperty("values.cards");
  });

  it("drops empty lines from a list, and marks a problem on the right entry", () => {
    const about = copy(defaultContent.about);
    about.functions = ["First", "   ", "b".repeat(241)];
    const result = checkContent("about", about);
    expect(result.value.functions).toHaveLength(2);
    // The long entry was third in the form, so that is where it is marked.
    expect(result.ok ? {} : result.errors).toHaveProperty("functions.2");
  });

  it("refuses two services with the same short name, and a short name with spaces", () => {
    const services = copy(defaultContent.services);
    services[1].slug = services[0].slug;
    services[2].slug = "Not A Slug";
    const result = checkContent("services", services);
    const errors = result.ok ? {} : result.errors;
    expect(errors["1.slug"]).toContain("another entry");
    expect(errors["2.slug"]).toContain("lower-case");
  });

  it("needs at least one phone number and a real email address", () => {
    const site = { ...copy(defaultContent.site), phones: [], email: "nope" };
    const result = checkContent("site", site);
    const errors = result.ok ? {} : result.errors;
    expect(errors.phones).toContain("At least one");
    expect(errors.email).toContain("not an email");
  });

  it("refuses an image address on a site other than Cloudinary", () => {
    const home = copy(defaultContent.home);
    home.hero.image.id = "https://example.org/photo.jpg";
    expect(checkContent("home", home).ok).toBe(false);
    home.hero.image.id = "site/hero";
    expect(checkContent("home", home).ok).toBe(true);
    home.hero.image.id =
      "https://res.cloudinary.com/demo/image/upload/v1/site/hero.jpg";
    expect(checkContent("home", home).ok).toBe(true);
  });

  it("copes with a value of the wrong kind altogether", () => {
    for (const value of [null, "text", 42, [], { hero: "no" }]) {
      const result = checkContent("home", value);
      expect(result.ok).toBe(false);
      expect(result.value.hero.headline).toBe("");
    }
    expect(checkContent("services", { not: "a list" }).ok).toBe(false);
  });
});

describe("emptyGroup", () => {
  it("gives every field of a new entry an empty value", () => {
    const card = (
      (contentSchema.home.field as ObjectField).fields.trust as ObjectField
    ).fields.cards;
    if (card.kind !== "list" || card.item.kind !== "object") {
      throw new Error("The schema changed: update this test.");
    }
    expect(emptyGroup(card.item)).toEqual({
      title: "",
      text: "",
      link: { label: "", href: "" },
    });
  });
});
