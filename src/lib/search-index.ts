// The index of pages for site search (spec section 6.7). It is built from the
// page content: each page's title and description, each service's title and
// summary, and the text that Home, About Us, each service and Contact Us show.
// Notices and documents are searched in the database instead.

import type { Content, PageText, Service } from "@/content/types";
import { ui } from "@/content/ui";

export type PageEntry = {
  title: string;
  /** The line of context shown under the title. */
  description: string;
  href: string;
  /** The rest of the page's text. It is searched, and it is not shown. */
  text?: string;
};

type IndexSource = {
  home: { title: string; description: string; text?: string };
  pages: Record<string, PageText>;
  /** The text each page shows beyond its title and description, by its key. */
  pageText?: Record<string, string>;
  services: Service[];
};

const pageRoutes: Record<string, string> = {
  about: "/about",
  services: "/services",
  news: "/news",
  downloads: "/downloads",
  contact: "/contact",
};

const PLACEHOLDER = /\[\[TODO:[^\]]*\]\]/g;

/**
 * Joins pieces of text into one string to search. Text the client has not
 * supplied yet is left out, so that no search finds a placeholder.
 */
function join(...parts: (string | null | undefined)[]): string {
  return parts
    .map((part) => (part ?? "").replace(PLACEHOLDER, " ").trim())
    .filter(Boolean)
    .join(" ");
}

function homeText({ home }: Pick<Content, "home">): string {
  return join(
    home.hero.headline,
    home.hero.intro,
    home.band.lineOne,
    home.band.lineTwo,
    home.callout?.heading,
    home.callout?.text,
    home.servicesHeading,
    home.trust.heading,
    ...home.trust.cards.flatMap((card) => [card.title, card.text]),
    home.featured?.heading,
    ...(home.featured?.items ?? []).flatMap((item) => [
      item.label,
      item.title,
      item.subtitle,
      item.text,
    ]),
    home.values.heading,
    home.values.caption,
    ...home.values.cards.flatMap((card) => [card.title, card.text]),
    home.cta.heading,
    home.cta.text,
  );
}

/** A part of a page with the heading the page gives it, when it has text. */
function headed(heading: string, ...parts: (string | undefined)[]): string[] {
  const text = join(...parts);
  return text ? [heading, text] : [];
}

// Every part the About Us page shows (spec section 6.2), each under the
// heading the page gives it. An office holder is in the content only once
// they agree to be named, and is found here with their biography.
function aboutText({ about }: Pick<Content, "about">): string {
  return join(
    about.intro,
    ...about.sections.flatMap((section) => [section.heading, section.body]),
    ...headed(ui.functions, ...(about.functions ?? [])),
    ...headed(ui.vision, about.statements.vision),
    ...headed(ui.mission, about.statements.mission),
    ...headed(ui.goal, about.statements.goal),
    ...headed(
      ui.coreValues,
      ...(about.values ?? []).flatMap((value) => [value.label, value.text]),
    ),
    ...headed(
      ui.history,
      ...(about.events ?? []).flatMap((event) => [
        event.date,
        event.title,
        event.detail,
        event.document?.title,
      ]),
    ),
    ...headed(
      ui.leadershipStructure,
      ...(about.roles ?? []).flatMap((role) => [
        role.title,
        role.text,
        role.holder?.name,
        role.holder?.note,
        role.holder?.bio,
      ]),
    ),
    ...headed(
      ui.officials,
      ...(about.officials ?? []).flatMap((official) => [
        official.name,
        official.position,
        official.institution,
      ]),
    ),
    ...headed(
      ui.leadershipByYear,
      ...(about.leadershipHistory ?? []).flatMap((entry) => [
        entry.year,
        ...entry.officers.flatMap((officer) => [
          officer.name,
          officer.position,
          officer.institution,
        ]),
      ]),
    ),
    ...headed(
      ui.committees,
      ...(about.committees ?? []).flatMap((committee) => [
        committee.name,
        ...committee.points,
      ]),
    ),
    ...headed(
      ui.partners,
      ...(about.partners ?? []).flatMap((partner) => [
        partner.name,
        partner.text,
      ]),
    ),
    ...headed(
      ui.sponsors,
      ...(about.sponsors ?? []).flatMap((sponsor) => [
        sponsor.name,
        sponsor.text,
      ]),
    ),
  );
}

function contactText({ site }: Pick<Content, "site">): string {
  return join(
    ...site.phones,
    site.email,
    ...site.physicalAddress,
    site.postalAddress,
    site.hours,
  );
}

/** What the index is built from, taken from the page content. */
export function indexSource(
  content: Pick<Content, "site" | "pages" | "services" | "home" | "about">,
): IndexSource {
  const { site, pages, services } = content;
  return {
    home: {
      title: site.name,
      description: site.description,
      text: homeText(content),
    },
    pages,
    pageText: { about: aboutText(content), contact: contactText(content) },
    services,
  };
}

/** Every entry the page search looks through. The search page is left out. */
export function buildPageIndex(source: IndexSource): PageEntry[] {
  return [
    { ...source.home, href: "/" },
    ...Object.entries(pageRoutes).flatMap(([key, href]) => {
      const page = source.pages[key];
      return page
        ? [
            {
              title: page.title,
              description: page.description,
              href,
              text: join(page.intro, source.pageText?.[key]),
            },
          ]
        : [];
    }),
    ...source.services.map((service) => ({
      title: service.title,
      description: service.summary,
      href: `/services#${service.slug}`,
      text: join(service.description, ...(service.points ?? [])),
    })),
  ];
}

/**
 * The entries that hold every word of the query. A match in the title comes
 * first, then one in the description, then one in the rest of the page's text.
 */
export function searchPages(query: string, index: PageEntry[]): PageEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return index
    .flatMap((entry) => {
      const title = entry.title.toLowerCase();
      const shown = `${title} ${entry.description.toLowerCase()}`;
      const all = `${shown} ${(entry.text ?? "").toLowerCase()}`;
      if (!words.every((word) => all.includes(word))) return [];
      const inTitle = words.filter((word) => title.includes(word)).length;
      const inShown = words.filter((word) => shown.includes(word)).length;
      return [{ entry, inTitle, inShown }];
    })
    .sort((a, b) => b.inTitle - a.inTitle || b.inShown - a.inShown)
    .map(({ entry }) => entry);
}
