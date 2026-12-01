import { ButtonLink } from "@/components/ui/button";
import { Card, CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SiteImage } from "@/components/ui/site-image";
import type { Home } from "@/content/types";

/**
 * Section 8: a full-width photo with a caption band, then three numbered
 * cards with a heading and one line each, and one button.
 */
export function Values({ values }: { values: Home["values"] }) {
  const cards = values.cards.slice(0, 3);

  return (
    <section data-section="values">
      <div className="relative">
        <SiteImage
          image={values.image}
          width={2100}
          height={900}
          sizes="100vw"
          className="aspect-4/3 max-h-[28rem] w-full object-cover md:aspect-21/9"
        />
        {values.caption && (
          <div className="on-dark absolute inset-x-0 bottom-0 bg-footer-bg/80 text-footer-text">
            <Container className="py-4">
              <p className="text-lg font-semibold">{values.caption}</p>
            </Container>
          </div>
        )}
      </div>
      <Container className="py-12 lg:py-20">
        <h2 className="max-w-3xl text-h2">{values.heading}</h2>
        {cards.length > 0 && (
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {cards.map((card, index) => (
              <li key={card.title}>
                <Card className="h-full">
                  <CardNumber value={index + 1} />
                  <h3 className="mt-4 text-h3">{card.title}</h3>
                  <p className="mt-2 text-text-muted">{card.text}</p>
                </Card>
              </li>
            ))}
          </ol>
        )}
        <div className="mt-8">
          <ButtonLink href={values.link.href}>{values.link.label}</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
