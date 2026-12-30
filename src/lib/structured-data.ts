// Structured data for search engines (spec section 11.2), as plain objects.
// Text the client has not supplied yet is left out.

import type { ConferenceEvent, Site } from "@/content/types";
import type { Notice } from "@/lib/data/types";
import { isImageUrl } from "@/lib/format";
import { realText } from "@/lib/seo";

type Json = Record<string, unknown>;

const clean = (data: Json): Json =>
  Object.fromEntries(
    Object.entries(data).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        !(Array.isArray(value) && value.length === 0),
    ),
  );

/** The home page: who runs the site. */
export function organizationLd(site: Site, siteUrl: string): Json {
  return clean({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo.png`,
    description: realText(site.description),
    email: realText(site.email),
    address: realText(site.postalAddress),
    telephone: site.phones.map((phone) => phone.replace(/\s+/g, ""))[0],
    sameAs: site.socials.map((social) => social.href),
  });
}

/**
 * The home page: the site's name and its short name, which lets a search
 * engine show "KENDSA" as the site's name in its results.
 */
export function websiteLd(site: Site, siteUrl: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.shortName,
    alternateName: site.name,
    url: siteUrl,
    inLanguage: "en-KE",
  };
}

/** Inner pages: the trail from the home page to this one. */
export function breadcrumbLd(
  trail: { label: string; href: string }[],
  siteUrl: string,
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${siteUrl}${crumb.href === "/" ? "" : crumb.href}`,
    })),
  };
}

/** A notice's poster, or the site's share image when it has none. */
function noticeImage(notice: Notice, siteUrl: string): string {
  return notice.attachmentUrl && isImageUrl(notice.attachmentUrl)
    ? notice.attachmentUrl
    : `${siteUrl}/opengraph-image`;
}

/** The conference, on the page of the notice about it. */
export function eventLd(
  event: ConferenceEvent,
  notice: Notice,
  site: Site,
  siteUrl: string,
): Json {
  return clean({
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: notice.excerpt,
    startDate: event.firstDay,
    endDate: event.lastDay,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue,
      address: { "@type": "PostalAddress", addressCountry: event.country },
    },
    image: noticeImage(notice, siteUrl),
    url: `${siteUrl}/news/${notice.slug}`,
    organizer: { "@type": "Organization", name: site.name, url: siteUrl },
  });
}

/** A notice: its headline and dates. */
export function newsArticleLd(
  notice: Notice,
  site: Site,
  siteUrl: string,
): Json {
  const url = `${siteUrl}/news/${notice.slug}`;
  return clean({
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: notice.title,
    description: notice.excerpt,
    datePublished: notice.publishedAt,
    dateModified: notice.updatedAt,
    url,
    mainEntityOfPage: url,
    image: noticeImage(notice, siteUrl),
    articleSection: notice.category,
    author: { "@type": "Organization", name: site.name, url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${siteUrl}/brand/logo.png` },
    },
  });
}
