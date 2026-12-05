import { TextLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Home } from "@/content/types";

/** Section 5: three cards, each with a title, short text and a link. */
export function TrustCards({ trust }: { trust: Home["trust"] }) {
  const cards = trust.cards.slice(0, 3);
  if (cards.length === 0) return null;

  return (
    <Section data-section="trust">
      <Container>
        <h2 className="max-w-3xl text-h2">{trust.heading}</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <li key={card.title}>
              <Card className="flex h-full flex-col border-t-4 border-t-accent">
                <h3 className="text-h3">{card.title}</h3>
                <p className="mt-2 text-text-muted">{card.text}</p>
                <div className="mt-auto pt-5">
                  <TextLink href={card.link.href} className="min-h-11">
                    {card.link.label}
                  </TextLink>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
