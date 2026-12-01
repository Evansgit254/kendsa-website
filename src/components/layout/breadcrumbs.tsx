import { ChevronRight } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { ui } from "@/content/ui";

export type Crumb = { label: string; href: string };

/** Home, then the trail it is given. The last entry is the page itself. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: ui.home, href: "/" }, ...items];

  return (
    <nav aria-label={ui.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-muted">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-text">
                  {crumb.label}
                </span>
              ) : (
                <AppLink
                  href={crumb.href}
                  className="underline underline-offset-4 hover:text-primary"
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
