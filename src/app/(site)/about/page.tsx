import { ArrowRight, CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { DocumentPages } from "@/components/ui/document-pages";
import {
  HolderPortrait,
  OfficeHolder,
  widensWhenBiographyOpen,
} from "@/components/ui/office-holder";
import { PageHeader } from "@/components/ui/page-header";
import { PhotoGrid } from "@/components/ui/photo-grid";
import { Prose } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { SiteImage } from "@/components/ui/site-image";
import type { AboutPartner } from "@/content/types";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { getContent } from "@/lib/data";
import { leadList } from "@/lib/lead-list";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => innerPageMetadata("about", "/about");

const columnsFrom768 = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

// The association in full (spec section 6.2): who it is, what it stands for,
// its history, how it is led, its committees and its partners. Each part is
// left out when it has no content, so the client can supply as much or as
// little as it wants.
//
// The layout follows the design made in Google Stitch: parts on white and on
// the tinted surface in turn, with white cards on the tint and tinted cards
// on white.
export default async function AboutPage() {
  const { about, pages } = await getContent();
  const page = pages.about;
  const sections = about.sections.filter((section) => section.body.trim());
  const functions = (about.functions ?? []).filter((item) => item.trim());
  const statements = [
    { label: ui.vision, text: about.statements.vision },
    { label: ui.mission, text: about.statements.mission },
    { label: ui.goal, text: about.statements.goal },
  ].filter((statement) => statement.text?.trim());
  const values = about.values ?? [];
  const events = about.events ?? [];
  const roles = about.roles ?? [];
  const committees = about.committees ?? [];
  const officials = about.officials ?? [];
  const leadershipHistory = about.leadershipHistory ?? [];

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/about" }]}
      />

      {about.intro.trim() && (
        <Section>
          <Container>
            <Prose
              markdown={about.intro}
              className="max-w-4xl text-lg leading-relaxed"
            />
          </Container>
        </Section>
      )}

      {sections.map((section) => {
        // A body written as a line and a list of titled entries is a row of
        // cards. Any other body is running text.
        const cards = leadList(section.body);

        return (
          <Section
            key={section.id}
            id={section.id}
            tone="surface"
            aria-labelledby={`${section.id}-title`}
          >
            <Container>
              <h2 id={`${section.id}-title`} className="text-h2">
                {section.heading}
              </h2>
              {cards ? (
                <>
                  {cards.lead && (
                    <Prose
                      markdown={cards.lead}
                      className="mt-4 max-w-3xl text-lg text-text-muted"
                    />
                  )}
                  <ol
                    className={cx(
                      "mt-10 grid gap-4 lg:gap-6",
                      cards.items.length % 3 === 0
                        ? "md:grid-cols-3"
                        : "md:grid-cols-2",
                    )}
                  >
                    {cards.items.map((item, index) => (
                      <li key={item.title}>
                        <Card tone="plain" className="h-full">
                          <CardNumber value={index + 1} />
                          <h3 className="mt-5 text-h3">{item.title}</h3>
                          <Prose
                            markdown={item.text}
                            className="mt-2 text-text-muted"
                          />
                        </Card>
                      </li>
                    ))}
                  </ol>
                </>
              ) : (
                <Prose markdown={section.body} className="mt-4 text-lg" />
              )}
            </Container>
          </Section>
        );
      })}

      {functions.length > 0 && (
        <Section aria-labelledby="functions-title">
          <Container>
            <h2 id="functions-title" className="text-h2">
              {ui.functions}
            </h2>
            <ol className="mt-6 max-w-[70ch] list-decimal space-y-2 pl-6">
              {functions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      {statements.length > 0 && (
        <Section>
          <Container>
            <ul
              className={cx(
                "grid gap-4 lg:gap-6",
                columnsFrom768[statements.length as 1 | 2 | 3],
              )}
            >
              {statements.map((statement) => (
                <li key={statement.label}>
                  <Card className="h-full shadow-card lg:p-8">
                    <h2 className="text-h3">{statement.label}</h2>
                    <p className="mt-3 leading-relaxed text-text-muted">
                      {statement.text}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {values.length > 0 && (
        <Section tone="surface" aria-labelledby="values-title">
          <Container>
            <h2 id="values-title" className="text-h2">
              {ui.coreValues}
            </h2>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {values.map((value) => (
                <Card key={value.label} tone="plain">
                  <dt className="text-h3">{value.label}</dt>
                  <dd className="mt-2 text-text-muted">{value.text}</dd>
                </Card>
              ))}
            </dl>
          </Container>
        </Section>
      )}

      {events.length > 0 && (
        <Section id="history" tone="surface" aria-labelledby="history-title">
          <Container>
            <h2 id="history-title" className="text-h2">
              {ui.history}
            </h2>
            {/* The line down the side joins the entries, oldest first. */}
            <ol className="mt-10 ml-2 space-y-4 border-l-2 border-primary/30 pl-6 md:pl-8">
              {events.map((event) => (
                <li key={`${event.date}-${event.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[calc(1.5rem+9px)] size-4 rounded-full border-4 border-surface bg-primary md:-left-[calc(2rem+9px)]"
                  />
                  <Card tone="plain" className="p-5">
                    <p className="text-sm font-semibold text-primary">
                      {event.date}
                    </p>
                    <h3 className="mt-1 font-display text-lg leading-snug font-bold">
                      {event.title}
                    </h3>
                    {event.detail && (
                      <p className="mt-1 text-sm text-text-muted">
                        {event.detail}
                      </p>
                    )}
                    <PhotoGrid
                      photos={event.photos ?? []}
                      title={event.title}
                      className="mt-5"
                    />
                    {event.document && (
                      <DocumentPages
                        document={event.document}
                        className="mt-5"
                      />
                    )}
                  </Card>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      {roles.length > 0 && (
        <Section aria-labelledby="leadership-title">
          <Container>
            <h2 id="leadership-title" className="text-h2">
              {ui.leadershipStructure}
            </h2>
            {/* Each card is as tall as its own content: one with a portrait
                is much taller than one without. */}
            <ul className="mt-10 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {roles.map((role) => (
                <li
                  key={role.title}
                  className={cx(role.holder && widensWhenBiographyOpen)}
                >
                  <Card className="shadow-card">
                    {/* A holder shows only once they have agreed to be named.
                        The portrait comes first, above the role. */}
                    {role.holder?.image && (
                      <HolderPortrait
                        image={role.holder.image}
                        className="mb-5"
                      />
                    )}
                    <h3 className="text-h3">{role.title}</h3>
                    <p className="mt-2 text-text-muted">{role.text}</p>
                    {role.holder && (
                      <OfficeHolder holder={role.holder} className="mt-6" />
                    )}
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {committees.length > 0 && (
        <Section
          id="committees"
          tone="surface"
          aria-labelledby="committees-title"
        >
          <Container>
            <h2 id="committees-title" className="text-h2">
              {ui.committees}
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
              {committees.map((committee) => (
                <li
                  key={committee.name}
                  className={cx(committee.officer && widensWhenBiographyOpen)}
                >
                  <Card tone="plain" className="h-full">
                    <h3 className="text-h3">{committee.name}</h3>
                    <ul className="mt-4 space-y-2.5 text-text-muted">
                      {committee.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <CircleCheck
                            aria-hidden="true"
                            className="mt-0.5 size-5 shrink-0 text-primary"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    {/* The committee's National Officer, under its points,
                        with a portrait if they have agreed to one. */}
                    {committee.officer && (
                      <div className="mt-6">
                        {committee.officer.image && (
                          <HolderPortrait
                            image={committee.officer.image}
                            className="mb-5"
                          />
                        )}
                        <p className="text-sm font-semibold text-primary">
                          {ui.nationalOfficer}
                        </p>
                        <OfficeHolder
                          holder={committee.officer}
                          className="mt-2"
                        />
                      </div>
                    )}
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <Organisations
        id="partners"
        title={ui.partners}
        items={about.partners ?? []}
      />
      {/* The sponsors stand apart from the partners, on a tinted band, so
          the two are not read as one list. */}
      <Organisations
        id="sponsors"
        title={ui.sponsors}
        items={about.sponsors ?? []}
        tinted
      />

      {officials.length > 0 && (
        <Section id="officials" aria-labelledby="officials-title">
          <Container>
            <h2 id="officials-title" className="text-h2">
              {ui.officials}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {officials.map((official) => (
                <li key={`${official.name}-${official.position}`}>
                  <Card className="h-full p-5">
                    <h3 className="font-display text-lg leading-snug font-bold">
                      {official.name}
                    </h3>
                    <p className="mt-1 text-text-muted">{official.position}</p>
                    <p className="mt-1 text-sm text-text-muted">
                      {official.institution}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {leadershipHistory.length > 0 && (
        <Section
          id="past-leadership"
          tone="surface"
          aria-labelledby="past-leadership-title"
        >
          <Container>
            <h2 id="past-leadership-title" className="text-h2">
              {ui.leadershipByYear}
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-6">
              {leadershipHistory.map((entry) => (
                <Card key={entry.year} tone="plain" className="h-full">
                  <h3 className="text-h3">{entry.year}</h3>
                  <ul className="mt-4 space-y-4">
                    {entry.officers.map((officer) => (
                      <li key={`${officer.position}-${officer.name}`}>
                        <p className="font-semibold">{officer.name}</p>
                        <p className="text-text-muted">{officer.position}</p>
                        <p className="text-sm text-text-muted">
                          {officer.institution}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* A rule along the top keeps the strip apart from the section above it
          when that is also on the tint. */}
      <section className="border-t border-border bg-surface">
        <Container className="flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center lg:py-16">
          <p className="text-h3 lg:text-h2">{ui.contactPrompt}</p>
          <ButtonLink href="/contact">
            {pages.contact.title}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}

/**
 * Partners or sponsors: a card each, those with a logo first so the logos
 * sit together, then the rest, each group in the order of the content.
 */
function Organisations({
  id,
  title,
  items,
  tinted = false,
}: {
  id: string;
  title: string;
  items: AboutPartner[];
  tinted?: boolean;
}) {
  const ordered = [
    ...items.filter((item) => item.logo),
    ...items.filter((item) => !item.logo),
  ];
  if (ordered.length === 0) return null;
  return (
    <Section
      id={id}
      tone={tinted ? "surface" : "plain"}
      aria-labelledby={`${id}-title`}
    >
      <Container>
        <h2 id={`${id}-title`} className="text-h2">
          {title}
        </h2>
        {/* On a phone each is a row, its logo beside its name, so the logos
            stay a sensible size and long names wrap whole. From 640px each
            is a card with the logo above the name. */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {ordered.map((item) => (
            <li key={item.name}>
              <Card
                tone={tinted ? "plain" : "surface"}
                className="flex h-full items-center gap-4 p-4 shadow-card sm:flex-col sm:items-stretch sm:p-5"
              >
                {item.logo && (
                  // The logo is shown whole on white in both themes. The name
                  // beside it says whose it is, so it has no description of
                  // its own unless the content gives one. The picture is
                  // pinned inside the panel, so the panel keeps its shape
                  // whatever the logo's own shape.
                  <div className="relative aspect-[3/2] w-32 shrink-0 rounded-lg bg-logo-panel sm:w-full">
                    <SiteImage
                      image={item.logo}
                      width={480}
                      height={320}
                      fit="whole"
                      sizes="(min-width: 1024px) 15rem, (min-width: 640px) 28vw, 8rem"
                      className="absolute inset-0 size-full object-contain p-2 sm:p-4"
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-display text-base leading-snug font-bold sm:text-lg">
                    {item.name}
                  </h3>
                  {item.text.trim() && (
                    <p className="mt-2 text-sm text-text-muted">{item.text}</p>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
