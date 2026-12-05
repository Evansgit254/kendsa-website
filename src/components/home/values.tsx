import { ButtonLink } from "@/components/ui/button";
import { Card, CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SiteImage } from "@/components/ui/site-image";
import type { Home } from "@/content/types";
import { cx } from "@/lib/cx";

/**
 * Section 8: the heading, a photo with the caption beside it as a large
 * statement, then up to four numbered cards with a heading and an optional
 * line each, and one button.
 */
export function Values({ values }: { values: Home["values"] }) {
  const cards = values.cards.slice(0, 4);

  return (
    <Section data-section="values" tone="surface">
      <Container>
        <h2 className="max-w-3xl text-h2">{values.heading}</h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="relative lg:col-span-2">
            {/* A soft shape behind the photo, for depth. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-3 translate-y-3 rounded-3xl bg-accent/25 max-sm:hidden"
            />
            <SiteImage
              image={values.image}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="relative aspect-4/3 w-full rounded-3xl object-cover shadow-float"
            />
          </div>
          {values.caption && (
            <p className="border-l-4 border-accent pl-5 text-h2 lg:col-span-3 lg:pl-7">
              {values.caption}
            </p>
          )}
        </div>
        {cards.length > 0 && (
          <ol
            className={cx(
              "mt-12 grid gap-4 sm:grid-cols-2",
              cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {cards.map((card, index) => (
              <li key={card.title}>
                <Card tone="plain" className="h-full">
                  <CardNumber value={index + 1} />
                  <h3 className="mt-4 font-display text-lg leading-snug font-bold">
                    {card.title}
                  </h3>
                  {card.text && (
                    <p className="mt-2 text-text-muted">{card.text}</p>
                  )}
                </Card>
              </li>
            ))}
          </ol>
        )}
        <div className="mt-10">
          <ButtonLink href={values.link.href}>{values.link.label}</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
