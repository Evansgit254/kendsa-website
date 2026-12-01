import { CardNumber, LinkCard } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Service } from "@/content/types";
import { cx } from "@/lib/cx";
import { serviceGridColumns } from "@/lib/grid";

const columnsFrom1024 = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

type Props = {
  heading: string;
  services: Service[];
};

/**
 * Section 4: up to eight numbered cards, each a link to its block on the
 * Services page. No icons or photos.
 */
export function ServicesGrid({ heading, services }: Props) {
  const shown = services.slice(0, 8);
  if (shown.length === 0) return null;

  return (
    <Section data-section="services">
      <Container>
        <h2 className="max-w-3xl text-h2">{heading}</h2>
        <ol
          className={cx(
            "mt-8 grid gap-4 sm:grid-cols-2",
            columnsFrom1024[serviceGridColumns(shown.length)],
          )}
        >
          {shown.map((service, index) => (
            <li key={service.slug}>
              <LinkCard href={`/services#${service.slug}`}>
                <CardNumber value={index + 1} />
                <h3 className="mt-4 text-lg leading-snug font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  {service.summary}
                </p>
              </LinkCard>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
