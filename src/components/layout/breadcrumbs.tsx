import { ChevronRight } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { JsonLd } from "@/components/ui/json-ld";
import { ui } from "@/content/ui";
import { getSiteUrl } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";

export type Crumb = { label: string; href: string };

/**
 * Home, then the trail it is given. The last entry is the page itself. It
 * sits in the page header, so its colours are those of the brand surface.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: ui.home, href: "/" }, ...items];

  return (
    <nav aria-label={ui.breadcrumb}>
      <JsonLd data={breadcrumbLd(trail, getSiteUrl())} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-on-brand-muted">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={crumb.href} className="flex min-w-0 items-center gap-2">
              {index > 0 && (
                <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
              )}
              {isLast ? (
                // A long title, such as a notice's, is cut short here: the H1
                // under the trail gives it in full.
                <span
                  aria-current="page"
                  className="max-w-md truncate font-semibold text-on-brand"
                >
                  {crumb.label}
                </span>
              ) : (
                <AppLink
                  href={crumb.href}
                  className="underline underline-offset-4 hover:text-on-brand"
                >
                  {crumb.label}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
