import { ArrowRight, CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { SiteImage } from "@/components/ui/site-image";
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
  const partners = about.partners ?? [];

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
                    {event.image && (
                      <SiteImage
                        image={event.image}
                        width={1200}
                        height={675}
                        sizes="(min-width: 768px) 576px, 100vw"
                        className="mt-4 aspect-video w-full max-w-xl rounded-xl object-cover"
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
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {roles.map((role) => (
                <li key={role.title}>
                  <Card className="h-full shadow-card">
                    {/* A holder shows only once they have agreed to be named. */}
                    {role.holder?.image && (
                      <SiteImage
                        image={role.holder.image}
                        width={320}
                        height={320}
                        sizes="80px"
                        className="mb-4 size-20 rounded-full object-cover"
                      />
                    )}
                    <h3 className="text-h3">{role.title}</h3>
                    {role.holder && (
                      <p className="mt-1 font-semibold text-primary">
                        {role.holder.name}
                      </p>
                    )}
                    <p className="mt-2 text-text-muted">{role.text}</p>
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
                <li key={committee.name}>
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
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {partners.length > 0 && (
        <Section id="partners" aria-labelledby="partners-title">
          <Container>
            <h2 id="partners-title" className="text-h2">
              {ui.partners}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Card className="h-full p-5 shadow-card">
                    <h3 className="font-display text-lg leading-snug font-bold">
                      {partner.name}
                    </h3>
                    <p className="mt-2 text-sm text-text-muted">
                      {partner.text}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <section className="bg-surface">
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
