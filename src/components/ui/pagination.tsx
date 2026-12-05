import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { noticesPageHref, paginationItems } from "@/lib/pagination";
import { AppLink } from "./app-link";

const item =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 font-semibold";
const link = "border-border bg-bg text-primary hover:border-primary";
const currentPage = "border-primary bg-primary text-on-primary";

type Props = {
  current: number;
  total: number;
  /** The address of a page. The notices list is the default. */
  hrefFor?: (page: number) => string;
};

/** Previous, numbered pages with long runs collapsed, and next. */
export function Pagination({
  current,
  total,
  hrefFor = noticesPageHref,
}: Props) {
  if (total <= 1) return null;

  return (
    <nav aria-label={ui.pagination}>
      <ul className="flex flex-wrap items-center gap-2">
        {current > 1 && (
          <li>
            <AppLink
              href={hrefFor(current - 1)}
              rel="prev"
              className={cx(item, link)}
            >
              {ui.previous}
              <span className="sr-only"> {ui.pageWord}</span>
            </AppLink>
          </li>
        )}

        {paginationItems(current, total).map((entry, index) =>
          entry === "gap" ? (
            <li
              key={`gap-${index}`}
              aria-hidden="true"
              className="px-1 text-text-muted"
            >
              …
            </li>
          ) : (
            <li key={entry}>
              <AppLink
                href={hrefFor(entry)}
                aria-current={entry === current ? "page" : undefined}
                className={cx(item, entry === current ? currentPage : link)}
              >
                <span className="sr-only">{ui.pageWord} </span>
                {entry}
              </AppLink>
            </li>
          ),
        )}

        {current < total && (
          <li>
            <AppLink
              href={hrefFor(current + 1)}
              rel="next"
              className={cx(item, link)}
            >
              {ui.next}
              <span className="sr-only"> {ui.pageWord}</span>
            </AppLink>
          </li>
        )}
      </ul>
    </nav>
  );
}
