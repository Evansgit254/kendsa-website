import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { SiteImage } from "@/components/ui/site-image";
import { about } from "@/content/about";
import { pages } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/content/ui";

const page = pages.about;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/about",
});

const sectionGap = "mt-12 lg:mt-16";

// A long, single-column page (spec section 6.2). Each part is left out when it
// has no content, so the client can supply as much or as little as it wants.
export default function AboutPage() {
  const sections = about.sections.filter((section) => section.body.trim());
  const functions = (about.functions ?? []).filter((item) => item.trim());
  const statements = [
    { label: ui.vision, text: about.statements.vision },
    { label: ui.mission, text: about.statements.mission },
    { label: ui.goal, text: about.statements.goal },
  ].filter((statement) => statement.text?.trim());
  const values = about.values ?? [];
  const leadership = about.leadership ?? [];

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/about" }]}
      />
      <Container className="py-10 lg:py-16">
        {about.intro.trim() && (
          <Prose markdown={about.intro} className="text-lg" />
        )}

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className={`${sectionGap} scroll-mt-6`}
          >
            <h2 id={`${section.id}-title`} className="text-h2">
              {section.heading}
            </h2>
            <Prose markdown={section.body} className="mt-4" />
          </section>
        ))}

        {functions.length > 0 && (
          <section aria-labelledby="functions-title" className={sectionGap}>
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

        {statements.length > 0 && (
          <ul className={`${sectionGap} grid gap-4 md:grid-cols-3`}>
            {statements.map((statement) => (
              <li key={statement.label}>
                <Card className="h-full border-t-4 border-t-accent">
                  <h2 className="text-h3">{statement.label}</h2>
                  <p className="mt-2 text-text-muted">{statement.text}</p>
                </Card>
              </li>
            ))}
          </ul>
        )}

        {values.length > 0 && (
          <section aria-labelledby="values-title" className={sectionGap}>
            <h2 id="values-title" className="text-h2">
              {ui.coreValues}
            </h2>
            <dl className="mt-4 max-w-[70ch] space-y-4">
              {values.map((value) => (
                <div key={value.label}>
                  <dt className="font-semibold">{value.label}</dt>
                  <dd className="text-text-muted">{value.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {leadership.length > 0 && (
          <section aria-labelledby="leadership-title" className={sectionGap}>
            <h2 id="leadership-title" className="text-h2">
              {ui.leadership}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {leadership.map((person) => (
                <li key={`${person.name}-${person.title}`}>
                  <div className="h-full overflow-hidden rounded-lg border border-border bg-surface">
                    <SiteImage
                      image={person.image}
                      width={600}
                      height={600}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-square w-full object-cover"
                    />
                    <div className="p-5">
                      <h3 className="text-lg leading-snug font-semibold">
                        {person.name}
                      </h3>
                      <p className="mt-1 text-text-muted">{person.title}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div
          className={`${sectionGap} flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8`}
        >
          <p className="text-lg font-semibold">{ui.contactPrompt}</p>
          <ButtonLink href="/contact">{pages.contact.title}</ButtonLink>
        </div>
      </Container>
    </>
  );
}
