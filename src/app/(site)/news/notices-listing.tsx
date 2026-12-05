import { notFound } from "next/navigation";
import { AppLink } from "@/components/ui/app-link";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { getContent, getNoticesPage } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { NOTICES_PER_PAGE, pageCount } from "@/lib/pagination";

/** The small label that names the kind of post. `filled` marks the newest notice. */
export function CategoryLabel({
  children,
  tone = "tint",
}: {
  children: string;
  tone?: "tint" | "filled";
}) {
  return (
    <span
      className={cx(
        "rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        tone === "filled"
          ? "bg-primary text-on-primary"
          : "bg-surface text-primary",
      )}
    >
      {children}
    </span>
  );
}

const lastFrom768 = { 1: "", 2: "md:col-span-2" };
const lastFrom1024 = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

/**
 * How many columns the last card takes so that the grid ends in a full row:
 * of two columns from 768px and of three from 1024px. The lead card, when
 * there is one, is two columns wide.
 */
function lastCardSpan(count: number, hasLead: boolean) {
  const others = hasLead ? count - 1 : count;
  const leftOver = (count + (hasLead ? 1 : 0)) % 3;
  return {
    md: (others % 2 === 1 ? 2 : 1) as 1 | 2,
    lg: (leftOver === 0 ? 1 : leftOver === 1 ? 3 : 2) as 1 | 2 | 3,
  };
}

/**
 * One page of the notices list (spec section 6.4): ten cards, each with the
 * date, a category label, the title and an excerpt. On the first page the
 * newest notice leads, in a larger card. A page number past the end shows the
 * not-found page.
 */
export async function NoticesListing({ page }: { page: number }) {
  const [{ pages }, { items, total }] = await Promise.all([
    getContent(),
    getNoticesPage(page, NOTICES_PER_PAGE),
  ]);
  const pageTotal = pageCount(total, NOTICES_PER_PAGE);
  if (page > pageTotal) notFound();

  const listing = pages.news;
  const crumbs =
    page === 1
      ? [{ label: listing.title, href: "/news" }]
      : [
          { label: listing.title, href: "/news" },
          { label: `${ui.pageLabel} ${page}`, href: `/news/page/${page}` },
        ];
  const hasLead = page === 1;
  const lastSpan = lastCardSpan(items.length, hasLead);

  return (
    <>
      <PageHeader title={listing.title} intro={listing.intro} crumbs={crumbs} />
      <div className="bg-surface">
        <Container className="py-10 lg:py-14">
          {items.length === 0 ? (
            <p className="text-lg text-text-muted">{ui.noNotices}</p>
          ) : (
            <>
              {pageTotal > 1 && (
                <p className="mb-6 inline-flex rounded-full bg-bg px-4 py-1.5 text-sm font-semibold text-text-muted lg:mb-8">
                  {ui.pageLabel} {page} {ui.of} {pageTotal}
                </p>
              )}
              <ol
                aria-label={listing.title}
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              >
                {items.map((notice, index) => {
                  const lead = hasLead && index === 0;
                  const isLast = index === items.length - 1;

                  return (
                    <li
                      key={notice.slug}
                      className={cx(
                        lead && "md:col-span-2",
                        !lead && isLast && lastFrom768[lastSpan.md],
                        !lead && isLast && lastFrom1024[lastSpan.lg],
                      )}
                    >
                      <article
                        className={cx(
                          "flex h-full flex-col rounded-2xl border border-border bg-bg p-6 shadow-card",
                          lead && "lg:p-8",
                        )}
                      >
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-text-muted">
                          <CategoryLabel tone={lead ? "filled" : "tint"}>
                            {notice.category}
                          </CategoryLabel>
                          <time dateTime={notice.publishedAt}>
                            {formatDate(notice.publishedAt)}
                          </time>
                        </p>
                        <h2
                          className={cx(
                            "mt-4",
                            lead
                              ? "text-h3 lg:text-[1.75rem]"
                              : "font-display text-xl leading-snug font-bold",
                          )}
                        >
                          <AppLink
                            href={`/news/${notice.slug}`}
                            className="underline-offset-4 hover:text-primary hover:underline"
                          >
                            {notice.title}
                          </AppLink>
                        </h2>
                        <p
                          className={cx(
                            "mt-3 line-clamp-3 text-text-muted",
                            !lead && "text-sm",
                          )}
                        >
                          {notice.excerpt}
                        </p>
                        {lead && (
                          <p className="mt-auto pt-6">
                            <span className="block border-t border-border pt-4">
                              <TextLink
                                href={`/news/${notice.slug}`}
                                className="min-h-11"
                              >
                                {ui.readNotice}
                                <span className="sr-only">
                                  : {notice.title}
                                </span>
                              </TextLink>
                            </span>
                          </p>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-10 flex justify-center lg:mt-14">
                <Pagination current={page} total={pageTotal} />
              </div>
            </>
          )}
        </Container>
      </div>
    </>
  );
}
