import { ButtonLink } from "@/components/ui/button";
import { Card, CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Home } from "@/content/types";

/** Section 5: three numbered cards, each with a title, short text and a button. */
export function TrustCards({ trust }: { trust: Home["trust"] }) {
  const cards = trust.cards.slice(0, 3);
  if (cards.length === 0) return null;

  return (
    <Section data-section="trust" tone="surface">
      <Container>
        <h2 className="max-w-3xl text-h2">{trust.heading}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <li key={card.title}>
              <Card tone="plain" className="flex h-full flex-col">
                <CardNumber value={index + 1} />
                <h3 className="mt-4 text-h3">{card.title}</h3>
                <p className="mt-2 text-text-muted">{card.text}</p>
                <div className="mt-auto pt-6">
                  <ButtonLink href={card.link.href} variant="secondary">
                    {card.link.label}
                  </ButtonLink>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
