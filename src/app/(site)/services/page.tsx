import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import type { Service } from "@/content/types";
import { ui } from "@/content/ui";
import { getContent } from "@/lib/data";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () =>
  innerPageMetadata("services", "/services");

const jumpLink =
  "hover:text-primary flex min-h-11 items-center gap-3 py-1.5 font-medium underline-offset-4 hover:underline";

/** The list of links to each service's block. It is used twice: see below. */
function ServiceLinks({ items }: { items: Service[] }) {
  return (
    <ol>
      {items.map((service, index) => (
        <li key={service.slug}>
          <AppLink href={`#${service.slug}`} className={jumpLink}>
            <span
              aria-hidden="true"
              className="w-6 shrink-0 text-sm font-semibold text-text-muted tabular-nums"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {service.title}
          </AppLink>
        </li>
      ))}
    </ol>
  );
}

// One card per entry, in order, on a tinted page. Each card's number matches
// its card on the home page, and its id is its slug, so /services#slug lands
// on it.
export default async function ServicesPage() {
  const { pages, services } = await getContent();
  const page = pages.services;

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/services" }]}
      />
      <div className="bg-surface">
        <Container className="py-10 lg:grid lg:grid-cols-[17rem_1fr] lg:gap-10 lg:py-16">
          {/* Below 1024px: a jump menu at the top, closed until it is wanted. */}
          <details className="mb-8 rounded-2xl border border-border bg-bg shadow-card lg:hidden">
            <summary className="flex min-h-11 cursor-pointer items-center px-5 py-2 font-semibold">
              {ui.jumpToSection}
            </summary>
            <nav aria-label={ui.sectionsOnThisPage} className="px-5 pb-3">
              <ServiceLinks items={services} />
            </nav>
          </details>

          {/* From 1024px: a side list that stays in view while the page scrolls. */}
          <nav
            aria-label={ui.sectionsOnThisPage}
            className="hidden self-start rounded-2xl border border-border bg-bg p-5 shadow-card lg:sticky lg:top-28 lg:block"
          >
            <p className="mb-2 text-label text-text-muted">{ui.onThisPage}</p>
            <ServiceLinks items={services} />
          </nav>

          <div className="space-y-4 lg:space-y-6">
            {services.map((service, index) => (
              <section
                key={service.slug}
                id={service.slug}
                aria-labelledby={`${service.slug}-title`}
                className="rounded-3xl border border-border bg-bg p-6 shadow-card lg:p-9"
              >
                <CardNumber value={index + 1} />
                <h2 id={`${service.slug}-title`} className="mt-4 text-h2">
                  {service.title}
                </h2>
                <Prose markdown={service.description} className="mt-4" />
                {service.points && service.points.length > 0 && (
                  <ul className="mt-4 max-w-[70ch] list-disc space-y-1.5 pl-6">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {service.link && (
                  <div className="mt-6">
                    <ButtonLink href={service.link.href} variant="secondary">
                      {service.link.label}
                    </ButtonLink>
                  </div>
                )}
              </section>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
