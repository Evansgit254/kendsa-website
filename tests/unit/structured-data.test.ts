import { describe, expect, it } from "vitest";
import type { Site } from "@/content/types";
import type { Notice } from "@/lib/data/types";
import {
  breadcrumbLd,
  eventLd,
  newsArticleLd,
  organizationLd,
  websiteLd,
} from "@/lib/structured-data";

const site: Site = {
  name: "Example Students Association",
  shortName: "ESA",
  tagline: "[[TODO: tagline]]",
  description: "[[TODO: description]]",
  phones: ["+254 700 000 000"],
  email: "hello@example.org",
  physicalAddress: [],
  postalAddress: "",
  mapUrl: "",
  mapImage: { id: "/placeholders/map.svg", alt: "" },
  socials: [{ platform: "instagram", href: "https://www.instagram.com/esa/" }],
};
const url = "https://example.org";

describe("organizationLd", () => {
  it("describes the organisation from the site content", () => {
    expect(organizationLd(site, url)).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Example Students Association",
      alternateName: "ESA",
      url,
      logo: "https://example.org/brand/logo.png",
      email: "hello@example.org",
      telephone: "+254700000000",
      sameAs: ["https://www.instagram.com/esa/"],
    });
  });

  it("includes the description once the client has supplied it", () => {
    const data = organizationLd({ ...site, description: "A real one." }, url);
    expect(data.description).toBe("A real one.");
  });

  it("leaves out what is empty", () => {
    const data = organizationLd({ ...site, socials: [], phones: [] }, url);
    expect(data).not.toHaveProperty("sameAs");
    expect(data).not.toHaveProperty("telephone");
  });
});

describe("websiteLd", () => {
  it("names the site by its short name, so a search engine can show it", () => {
    expect(websiteLd(site, url)).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "ESA",
      alternateName: "Example Students Association",
      url,
      inLanguage: "en-KE",
    });
  });
});

describe("breadcrumbLd", () => {
  it("numbers the trail and gives full addresses", () => {
    const data = breadcrumbLd(
      [
        { label: "Home", href: "/" },
        { label: "News & Notices", href: "/news" },
      ],
      url,
    );
    expect(data.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: url },
      {
        "@type": "ListItem",
        position: 2,
        name: "News & Notices",
        item: "https://example.org/news",
      },
    ]);
  });
});

const notice: Notice = {
  slug: "a-notice",
  title: "A notice",
  category: "Notice",
  publishedAt: "2026-12-01T06:00:00.000Z",
  updatedAt: "2026-12-02T06:00:00.000Z",
  excerpt: "What it says.",
  body: "The body.",
  attachmentUrl: null,
  attachmentLabel: null,
};

describe("newsArticleLd", () => {
  it("carries the headline, the dates and the publisher", () => {
    const data = newsArticleLd(notice, site, url);
    expect(data).toMatchObject({
      "@type": "NewsArticle",
      headline: "A notice",
      datePublished: "2026-12-01T06:00:00.000Z",
      dateModified: "2026-12-02T06:00:00.000Z",
      url: "https://example.org/news/a-notice",
      image: "https://example.org/opengraph-image",
    });
    expect(data.publisher).toMatchObject({
      name: "Example Students Association",
    });
  });
});

describe("eventLd", () => {
  it("gives the days, the place and the organiser, with the poster", () => {
    const poster = "https://res.cloudinary.com/demo/image/upload/poster.jpg";
    const data = eventLd(
      {
        noticeSlug: "a-notice",
        name: "An example conference",
        firstDay: "2027-03-03",
        lastDay: "2027-03-04",
        venue: "Example University",
        country: "KE",
      },
      { ...notice, attachmentUrl: poster },
      site,
      url,
    );
    expect(data).toMatchObject({
      "@type": "Event",
      startDate: "2027-03-03",
      endDate: "2027-03-04",
      location: {
        name: "Example University",
        address: { addressCountry: "KE" },
      },
      image: poster,
      url: "https://example.org/news/a-notice",
      organizer: { name: "Example Students Association" },
    });
  });
});
