import { notFound } from "next/navigation";
import { AppLink } from "@/components/ui/app-link";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { ui } from "@/content/ui";
import { getContent, getNoticesPage } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { NOTICES_PER_PAGE, pageCount } from "@/lib/pagination";

/** The small label that names the kind of post. */
export function CategoryLabel({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold tracking-wide text-text-muted uppercase">
      {children}
    </span>
  );
}

/**
 * One page of the notices list (spec section 6.4): ten cards, each with the
 * date, a category label, the title and an excerpt. A page number past the
 * end shows the not-found page.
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

  return (
    <>
      <PageHeader title={listing.title} intro={listing.intro} crumbs={crumbs} />
      <div className="bg-surface">
        <Container className="py-10 lg:py-16">
          {items.length === 0 ? (
            <p className="text-lg text-text-muted">{ui.noNotices}</p>
          ) : (
            <>
              {pageTotal > 1 && (
                <p className="mb-4 text-sm font-semibold text-text-muted">
                  {ui.pageLabel} {page} {ui.of} {pageTotal}
                </p>
              )}
              <ol aria-label={listing.title} className="max-w-4xl space-y-4">
                {items.map((notice) => (
                  <li key={notice.slug}>
                    <Card tone="plain" className="lg:p-8">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                        <time dateTime={notice.publishedAt}>
                          {formatDate(notice.publishedAt)}
                        </time>
                        <CategoryLabel>{notice.category}</CategoryLabel>
                      </p>
                      <h2 className="mt-3 text-h3">
                        <AppLink
                          href={`/news/${notice.slug}`}
                          className="underline-offset-4 hover:text-primary hover:underline"
                        >
                          {notice.title}
                        </AppLink>
                      </h2>
                      <p className="mt-2 text-text-muted">{notice.excerpt}</p>
                    </Card>
                  </li>
                ))}
              </ol>
              <div className="mt-10">
                <Pagination current={page} total={pageTotal} />
              </div>
            </>
          )}
        </Container>
      </div>
    </>
  );
}
