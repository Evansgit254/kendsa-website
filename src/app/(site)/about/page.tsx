import { CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { SiteImage } from "@/components/ui/site-image";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { getContent } from "@/lib/data";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => innerPageMetadata("about", "/about");

const statementColumns = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

// The association in full (spec section 6.2): who it is, what it stands for,
// its history, how it is led, its committees and its partners. Each part is
// left out when it has no content, so the client can supply as much or as
// little as it wants. The parts sit on alternating backgrounds.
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
  const hasIntro = about.intro.trim() !== "";

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/about" }]}
      />

      {(hasIntro || sections.length > 0 || functions.length > 0) && (
        <Section>
          <Container className="space-y-12 lg:space-y-16">
            {hasIntro && (
              <Prose
                markdown={about.intro}
                className="text-xl leading-relaxed lg:text-2xl lg:leading-relaxed"
              />
            )}

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
              >
                <h2 id={`${section.id}-title`} className="text-h2">
                  {section.heading}
                </h2>
                <Prose markdown={section.body} className="mt-4 text-lg" />
              </section>
            ))}

            {functions.length > 0 && (
              <section aria-labelledby="functions-title">
                <h2 id="functions-title" className="text-h2">
                  {ui.functions}
                </h2>
                <ol className="mt-4 max-w-[70ch] list-decimal space-y-2 pl-6">
                  {functions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            )}
          </Container>
        </Section>
      )}

      {(statements.length > 0 || values.length > 0) && (
        <Section tone="surface">
          <Container className="space-y-12 lg:space-y-16">
            {statements.length > 0 && (
              <ul
                className={cx(
                  "grid gap-4",
                  statementColumns[statements.length as 1 | 2 | 3],
                )}
              >
                {statements.map((statement, index) => (
                  <li key={statement.label}>
                    {/* The first, the vision, is on the brand green. */}
                    <div
                      className={cx(
                        "h-full rounded-3xl p-7 lg:p-9",
                        index === 0
                          ? "bg-brand text-on-brand"
                          : "border border-border bg-bg shadow-card",
                      )}
                    >
                      <h2
                        className={cx(
                          "text-label",
                          index === 0 ? "text-on-brand-muted" : "text-primary",
                        )}
                      >
                        {statement.label}
                      </h2>
                      <p className="mt-3 font-display text-xl leading-snug font-bold lg:text-2xl">
                        {statement.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {values.length > 0 && (
              <section aria-labelledby="values-title">
                <h2 id="values-title" className="text-h2">
                  {ui.coreValues}
                </h2>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {values.map((value) => (
                    <Card key={value.label} tone="plain">
                      <dt className="font-display text-lg font-bold">
                        {value.label}
                      </dt>
                      <dd className="mt-2 text-text-muted">{value.text}</dd>
                    </Card>
                  ))}
                </dl>
              </section>
            )}
          </Container>
        </Section>
      )}

      {events.length > 0 && (
        <Section id="history" aria-labelledby="history-title">
          <Container className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_2fr]">
            <h2 id="history-title" className="text-h2">
              {ui.history}
            </h2>
            {/* The line down the side joins the entries, oldest first. */}
            <ol className="border-l-2 border-border">
              {events.map((event) => (
                <li
                  key={`${event.date}-${event.title}`}
                  className="relative pb-4 pl-6 last:pb-0 md:pl-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[9px] size-4 rounded-full border-4 border-bg bg-accent"
                  />
                  <Card className="p-5">
                    <p className="text-label text-primary">{event.date}</p>
                    <h3 className="mt-1.5 font-display text-lg leading-snug font-bold">
                      {event.title}
                    </h3>
                    {event.detail && (
                      <p className="mt-1 max-w-[70ch] text-text-muted">
                        {event.detail}
                      </p>
                    )}
                    {event.image && (
                      <SiteImage
                        image={event.image}
                        width={1200}
                        height={675}
                        sizes="(min-width: 1024px) 576px, 100vw"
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
        <Section tone="surface" aria-labelledby="leadership-title">
          <Container>
            <h2 id="leadership-title" className="text-h2">
              {ui.leadershipStructure}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {roles.map((role) => (
                <li key={role.title}>
                  <Card tone="plain" className="h-full">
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
                    <h3 className="font-display text-lg leading-snug font-bold">
                      {role.title}
                    </h3>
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
        <Section id="committees" aria-labelledby="committees-title">
          <Container>
            <h2 id="committees-title" className="text-h2">
              {ui.committees}
            </h2>
            <ul className="mt-10 grid gap-4 lg:grid-cols-3">
              {committees.map((committee) => (
                <li key={committee.name}>
                  <Card className="h-full border-t-4 border-t-accent">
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
        <Section tone="surface" id="partners" aria-labelledby="partners-title">
          <Container>
            <h2 id="partners-title" className="text-h2">
              {ui.partners}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Card tone="plain" className="h-full">
                    <h3 className="font-display leading-snug font-bold">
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

      <section className="on-brand bg-brand text-on-brand">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 py-12 lg:py-16">
          <p className="text-h2">{ui.contactPrompt}</p>
          <ButtonLink href="/contact" variant="onBrand">
            {pages.contact.title}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
