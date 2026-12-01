import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Home } from "@/content/types";

/**
 * Section 7: up to three columns, each with a small label, a title, an
 * optional subtitle, a description and one or two links. Hidden when there
 * are none.
 */
export function FeaturedLinks({ featured }: { featured: Home["featured"] }) {
  const items = featured?.items.slice(0, 3) ?? [];
  if (!featured || items.length === 0) return null;

  return (
    <Section data-section="featured" tone="surface">
      <Container>
        <h2 className="max-w-3xl text-h2">{featured.heading}</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.title}
              className="flex flex-col border-t-4 border-accent pt-5"
            >
              <p className="text-nav text-text-muted">{item.label}</p>
              <h3 className="mt-2 text-h3">{item.title}</h3>
              {item.subtitle && (
                <p className="mt-1 font-semibold">{item.subtitle}</p>
              )}
              <p className="mt-3 text-text-muted">{item.text}</p>
              <ul className="mt-auto space-y-1 pt-4">
                {item.links.slice(0, 2).map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <TextLink href={link.href} className="min-h-11">
                      {link.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
