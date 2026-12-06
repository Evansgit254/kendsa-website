import { ArrowUpRight } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { CardNumber, LinkCard } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SiteImage } from "@/components/ui/site-image";
import type { Service } from "@/content/types";
import { cx } from "@/lib/cx";
import { hasLeadCard, lastCardSpan, serviceGridColumns } from "@/lib/grid";

const columnsFrom1024 = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

const spanFrom640 = { 1: "", 2: "sm:col-span-2" };
const spanFrom1024 = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
};

type Props = {
  heading: string;
  services: Service[];
};

/**
 * Section 4: up to eight numbered cards, each a link to its block on the
 * Services page. With five or more, the first is a large card in the brand
 * green and the last widens to finish the row. No icons, and no pictures
 * but one: the large card shows its service's poster or photo, if it has one.
 */
export function ServicesGrid({ heading, services }: Props) {
  const shown = services.slice(0, 8);
  if (shown.length === 0) return null;

  const lead = hasLeadCard(shown.length);
  const lastSpan = lastCardSpan(shown.length);

  return (
    <Section data-section="services" tone="surface">
      <Container>
        <h2 className="max-w-3xl text-h2">{heading}</h2>
        <ol
          className={cx(
            "mt-10 grid gap-4 sm:grid-cols-2",
            lead
              ? "lg:grid-cols-4"
              : columnsFrom1024[serviceGridColumns(shown.length)],
          )}
        >
          {shown.map((service, index) => {
            const href = `/services#${service.slug}`;

            if (lead && index === 0) {
              const poster = service.image;

              return (
                <li key={service.slug} className="sm:col-span-2 lg:row-span-2">
                  <AppLink
                    href={href}
                    className={cx(
                      "on-brand flex h-full min-h-64 flex-col rounded-3xl bg-brand p-7 text-on-brand shadow-card transition hover:-translate-y-0.5 hover:shadow-float motion-reduce:transform-none lg:p-8",
                      poster ? "gap-6" : "justify-between gap-10",
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <CardNumber value={1} tone="onBrand" />
                      <ArrowUpRight aria-hidden="true" className="size-7" />
                    </div>
                    {poster ? (
                      // As Stitch drew it: the words on the left and the
                      // poster, whole, on the right. On a phone the poster
                      // sits under the words.
                      <div className="grid flex-1 items-center gap-6 sm:grid-cols-12">
                        <div className="sm:col-span-7 lg:col-span-6">
                          <h3 className="text-h2 lg:text-h3">
                            {service.title}
                          </h3>
                          <p className="mt-3 text-lg text-on-brand-muted">
                            {service.summary}
                          </p>
                        </div>
                        <div className="aspect-[5/7] w-full overflow-hidden rounded-xl bg-on-brand shadow-float sm:col-span-5 lg:col-span-6">
                          <SiteImage
                            image={poster}
                            width={600}
                            height={840}
                            fit="whole"
                            sizes="(min-width: 1024px) 240px, (min-width: 640px) 38vw, 85vw"
                            className="size-full object-contain"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h3 className="text-h2">{service.title}</h3>
                        <p className="mt-3 max-w-md text-lg text-on-brand-muted">
                          {service.summary}
                        </p>
                      </div>
                    )}
                  </AppLink>
                </li>
              );
            }

            const isLast = index === shown.length - 1;

            return (
              <li
                key={service.slug}
                className={cx(
                  isLast && spanFrom640[lastSpan.sm],
                  isLast && spanFrom1024[lastSpan.lg],
                )}
              >
                <LinkCard href={href} tone="plain">
                  <CardNumber value={index + 1} />
                  <h3 className="mt-4 font-display text-lg leading-snug font-bold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-muted">
                    {service.summary}
                  </p>
                </LinkCard>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
