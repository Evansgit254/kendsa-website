import type { Metadata } from "next";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { CardNumber } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { pages } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/content/services";
import type { Service } from "@/content/types";
import { ui } from "@/content/ui";

const page = pages.services;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/services",
});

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

// One block per service, in order. Each block's number matches its card on the
// home page, and its id is its slug, so /services#slug lands on it.
export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/services" }]}
      />
      <Container className="py-10 lg:grid lg:grid-cols-[17rem_1fr] lg:gap-12 lg:py-16">
        {/* Below 1024px: a jump menu at the top, closed until it is wanted. */}
        <details className="mb-10 rounded-lg border border-border bg-surface lg:hidden">
          <summary className="flex min-h-11 cursor-pointer items-center px-4 py-2 font-semibold">
            {ui.jumpToService}
          </summary>
          <nav aria-label={ui.servicesOnThisPage} className="px-4 pb-3">
            <ServiceLinks items={services} />
          </nav>
        </details>

        {/* From 1024px: a side list that stays in view while the page scrolls. */}
        <nav
          aria-label={ui.servicesOnThisPage}
          className="hidden self-start lg:sticky lg:top-6 lg:block"
        >
          <p className="mb-2 text-nav text-text-muted">{ui.onThisPage}</p>
          <ServiceLinks items={services} />
        </nav>

        <div className="space-y-12">
          {services.map((service, index) => (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="scroll-mt-6 border-t border-border pt-10 first:border-t-0 first:pt-0"
            >
              <CardNumber value={index + 1} />
              <h2 id={`${service.slug}-title`} className="mt-3 text-h2">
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
    </>
  );
}
