import { ArrowRight, CircleCheck } from "lucide-react";
import { getCldImageUrl } from "next-cloudinary";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { SiteImage } from "@/components/ui/site-image";
import type { Img, Service } from "@/content/types";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { getContent } from "@/lib/data";
import { pairedSpans } from "@/lib/grid";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () =>
  innerPageMetadata("services", "/services");

const jumpLink =
  "hover:bg-surface hover:text-primary flex min-h-11 items-center gap-3 rounded-xl px-3 py-1.5 font-medium";

/** An entry with this much to say takes the full width. */
const LONG_DESCRIPTION = 500;
const MANY_POINTS = 5;
const MANY_PHOTOS = 3;

const twoDigits = (value: number) => String(value).padStart(2, "0");

/**
 * Where a picture opens full size: its own file, or a large copy from
 * Cloudinary. None while Cloudinary is not set up, as on a fresh checkout.
 */
function fullSize(photo: Img): string | null {
  if (photo.id.startsWith("/")) return photo.id;
  if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) return null;
  return getCldImageUrl({ src: photo.id, width: 1600 });
}

/**
 * An entry's pictures, such as certificates: shown whole, two to a row on a
 * phone, and each opens full size in a new tab, where it can be read.
 */
function Photos({ photos, wide }: { photos: Img[]; wide: boolean }) {
  return (
    <ul
      className={cx(
        "mt-6 grid grid-cols-2 gap-3 lg:gap-4",
        wide && "md:grid-cols-3 lg:grid-cols-4",
      )}
    >
      {photos.map((photo) => {
        const href = fullSize(photo);
        const picture = (
          <SiteImage
            image={photo}
            width={600}
            height={424}
            fit="whole"
            sizes={
              wide
                ? "(min-width: 1024px) 14rem, (min-width: 768px) 30vw, 45vw"
                : "(min-width: 1024px) 18rem, 45vw"
            }
            className="h-auto w-full"
          />
        );
        const frame =
          "block overflow-hidden rounded-lg border border-border bg-bg";
        return (
          <li key={photo.id}>
            {href ? (
              <AppLink
                href={href}
                newTab
                className={cx(frame, "transition hover:border-primary")}
              >
                {picture}
              </AppLink>
            ) : (
              <div className={frame}>{picture}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The list of links to each entry's card. It is used twice: see below. */
function ServiceLinks({ items }: { items: Service[] }) {
  return (
    <ol className="-mx-3">
      {items.map((service, index) => (
        <li key={service.slug}>
          <AppLink href={`#${service.slug}`} className={jumpLink}>
            <span
              aria-hidden="true"
              className="w-6 shrink-0 font-display text-sm font-extrabold text-primary tabular-nums"
            >
              {twoDigits(index + 1)}
            </span>
            {service.title}
          </AppLink>
        </li>
      ))}
    </ol>
  );
}

/** An entry's points, in a tinted box. A wide box sets them in two columns. */
function Points({
  points,
  columns,
  className,
}: {
  points: string[];
  columns: 1 | 2;
  className?: string;
}) {
  const Icon = columns === 2 ? CircleCheck : ArrowRight;

  return (
    <ul
      className={cx(
        "grid gap-x-6 gap-y-2.5 rounded-2xl bg-surface p-5 text-sm",
        columns === 2 && "sm:grid-cols-2",
        className,
      )}
    >
      {points.map((point) => (
        <li key={point} className="flex gap-2.5">
          <Icon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-primary"
          />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

// One card per entry, in order, on a tinted page (spec section 6.3). Each
// card's number matches its card on the home page, and its id is its slug, so
// /services#slug lands on it.
//
// The layout follows the design made in Google Stitch: a grid of two columns
// from 1024px, where the first entry and any entry with a lot to say take the
// full width and the rest sit in pairs.
export default async function ServicesPage() {
  const { pages, services } = await getContent();
  const page = pages.services;
  const spans = pairedSpans(
    services.map(
      (service, index) =>
        index === 0 ||
        service.description.length > LONG_DESCRIPTION ||
        (service.points?.length ?? 0) > MANY_POINTS ||
        (service.photos?.length ?? 0) >= MANY_PHOTOS,
    ),
  );

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/services" }]}
      />
      <div className="bg-surface">
        <Container className="py-10 lg:grid lg:grid-cols-[16rem_1fr] lg:items-start lg:gap-8 lg:py-16 xl:grid-cols-[18rem_1fr]">
          {/* Below 1024px: a jump menu at the top, closed until it is wanted. */}
          <details className="mb-6 rounded-2xl border border-border bg-bg shadow-card lg:hidden">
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
            className="hidden rounded-2xl border border-border bg-bg p-6 shadow-card lg:sticky lg:top-28 lg:block"
          >
            <p className="mb-3 text-label text-primary">{ui.onThisPage}</p>
            <ServiceLinks items={services} />
          </nav>

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {services.map((service, index) => {
              const wide = spans[index] === 2;
              const points = service.points ?? [];
              // A wide card with little text and few points sets the points
              // beside the text. A long list goes under it, in two columns.
              const beside =
                wide &&
                points.length > 0 &&
                points.length <= MANY_POINTS &&
                service.description.length <= LONG_DESCRIPTION;

              return (
                <section
                  key={service.slug}
                  id={service.slug}
                  aria-labelledby={`${service.slug}-title`}
                  className={cx(
                    "flex flex-col rounded-3xl border border-border bg-bg p-6 shadow-card lg:p-8",
                    wide && "lg:col-span-2",
                  )}
                >
                  {/* Stitch drew the number faint. The accent green is the
                      palest that still passes contrast at this size. */}
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl leading-none font-extrabold text-accent tabular-nums lg:text-6xl"
                  >
                    {twoDigits(index + 1)}
                  </span>
                  <div
                    className={cx(
                      "mt-4 flex flex-1 flex-col gap-6",
                      beside && "md:flex-row md:items-start md:gap-8",
                    )}
                  >
                    <div className={cx(beside && "md:flex-1")}>
                      <h2
                        id={`${service.slug}-title`}
                        className={wide ? "text-h2" : "text-h3"}
                      >
                        {service.title}
                      </h2>
                      <Prose
                        markdown={service.description}
                        className="mt-3 text-text-muted"
                      />
                      {service.link && (
                        <div className="mt-6">
                          <ButtonLink
                            href={service.link.href}
                            variant="secondary"
                          >
                            {service.link.label}
                          </ButtonLink>
                        </div>
                      )}
                    </div>
                    {points.length > 0 && (
                      <Points
                        points={points}
                        columns={wide && !beside ? 2 : 1}
                        className={cx(
                          !wide && "mt-auto",
                          beside && "md:w-2/5 md:shrink-0",
                        )}
                      />
                    )}
                  </div>
                  {(service.photos?.length ?? 0) > 0 && (
                    <Photos photos={service.photos ?? []} wide={wide} />
                  )}
                </section>
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
}
