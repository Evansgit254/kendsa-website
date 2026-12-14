import type { EventDocument } from "@/content/types";
import { cx } from "@/lib/cx";
import { AppLink } from "./app-link";
import { fullSizeHref, SiteImage } from "./site-image";

type Props = {
  document: EventDocument;
  className?: string;
};

/**
 * A document on a timeline entry, such as a letter: what it is, then a
 * picture of each page, whole, on a page-shaped white panel. Each page opens
 * full size in a new tab, where it can be read. Two pages to a row on a
 * phone, four from 640px and six from 1024px, so they stay the size of a
 * preview and the entry does not grow too tall.
 */
export function DocumentPages({ document, className }: Props) {
  if (document.pages.length === 0) return null;
  return (
    <figure className={className}>
      <figcaption className="text-sm font-semibold">
        {document.title}
      </figcaption>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {document.pages.map((page, index) => {
          const href = fullSizeHref(page);
          // The panel keeps the shape of an A4 page whatever the picture's
          // own shape, and the picture is pinned inside it, whole.
          const frame =
            "relative block aspect-[600/849] overflow-hidden rounded-lg border border-border bg-paper";
          const picture = (
            <SiteImage
              image={page}
              width={600}
              height={849}
              fit="whole"
              sizes="(min-width: 1024px) 11rem, (min-width: 640px) 22vw, 40vw"
              className="absolute inset-0 size-full object-contain"
            />
          );
          return (
            <li key={`${index}-${page.id}`}>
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
    </figure>
  );
}
