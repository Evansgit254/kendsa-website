import { CalendarDays, Download, FileText, SearchX } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { SearchForm } from "@/components/layout/search-form";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { PageHeader } from "@/components/ui/page-header";
import { StateActions, StateCard } from "@/components/ui/state-card";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import {
  getContent,
  searchDownloads,
  searchNotices,
  type DownloadSearchResult,
  type NoticeListItem,
} from "@/lib/data";
import { fileDetails, formatDate } from "@/lib/format";
import { cleanQuery, isSearchable } from "@/lib/search";
import { buildPageIndex, indexSource, searchPages } from "@/lib/search-index";
import { NO_INDEX } from "@/lib/seo";

// Search results are never indexed (spec section 6.7).
export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getContent();
  return { title: pages.search.title, robots: NO_INDEX };
}

const resultLink =
  "text-primary font-display text-xl leading-snug font-bold underline-offset-4 hover:underline";
const searchCard =
  "rounded-3xl border border-border bg-bg p-5 shadow-card lg:p-8";

/** One kind of result, under its heading and count, as a grid of cards. */
function Group({
  id,
  title,
  count,
  columns,
  children,
}: {
  id: string;
  title: string;
  count: number;
  /** The grid's columns from 768px up. Without it, one column. */
  columns?: string;
  children: React.ReactNode;
}) {
  if (count === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-10 lg:mt-12">
      <h2 id={id} className="border-b border-border pb-3 text-h3">
        {title} <span className="font-normal text-text-muted">({count})</span>
      </h2>
      <ul className={cx("mt-6 grid gap-4 lg:gap-6", columns)}>{children}</ul>
    </section>
  );
}

/**
 * Reads the query from the address and shows the results. It runs on every
 * request and is not cached (spec section 8.4).
 */
async function Results({
  searchParams,
}: Pick<PageProps<"/search">, "searchParams">) {
  const query = cleanQuery((await searchParams).q);
  const content = await getContent();
  const { pages } = content;

  if (!isSearchable(query)) {
    return (
      <div className={searchCard}>
        <SearchForm id="search-page" defaultValue={query} large />
        <p className="mt-4 text-text-muted">{ui.searchPrompt}</p>
      </div>
    );
  }

  // Nothing from here on is worked out ahead of time. This sits outside the
  // try block below, so that only a real search failure is caught there.
  await connection();

  const pageResults = searchPages(query, buildPageIndex(indexSource(content)));

  let notices: NoticeListItem[] = [];
  let documents: DownloadSearchResult[] = [];
  let failed = false;
  try {
    [notices, documents] = await Promise.all([
      searchNotices(query),
      searchDownloads(query),
    ]);
  } catch (error) {
    // Logged for tracing. The visitor sees a plain message, never the cause.
    console.error("Search failed:", error);
    failed = true;
  }

  const total = pageResults.length + notices.length + documents.length;

  return (
    <>
      <div className={searchCard}>
        <SearchForm id="search-page" defaultValue={query} large />
        <p className="mt-4 text-text-muted" role="status">
          {ui.resultsFor} <strong className="text-text">“{query}”</strong>:{" "}
          <strong className="text-primary">{total}</strong>
        </p>
      </div>

      {failed && (
        <p className="mt-6 max-w-3xl rounded-r-2xl border-l-4 border-accent bg-bg p-4">
          {ui.searchFailed}
        </p>
      )}

      {total === 0 && !failed && (
        <StateCard
          icon={SearchX}
          title={ui.noResults}
          text={ui.noResultsHelp}
          className="mt-6 lg:mt-8"
        >
          <StateActions>
            {[pages.news, pages.downloads, pages.contact].map(
              (target, index) => (
                <li key={target.title}>
                  <ButtonLink
                    href={["/news", "/downloads", "/contact"][index]}
                    variant="secondary"
                  >
                    {target.title}
                  </ButtonLink>
                </li>
              ),
            )}
          </StateActions>
        </StateCard>
      )}

      <Group
        id="results-pages"
        title={ui.searchPages}
        count={pageResults.length}
        columns="md:grid-cols-2 lg:grid-cols-3"
      >
        {pageResults.map((result) => (
          <li key={result.href}>
            <Card tone="plain" className="h-full">
              <p>
                <Chip tone="tint">{ui.pageResult}</Chip>
              </p>
              <p className="mt-4">
                <AppLink href={result.href} className={resultLink}>
                  {result.title}
                </AppLink>
              </p>
              <p className="mt-2 text-text-muted">{result.description}</p>
            </Card>
          </li>
        ))}
      </Group>

      <Group
        id="results-notices"
        title={ui.searchNotices}
        count={notices.length}
        columns="md:grid-cols-2"
      >
        {notices.map((notice) => (
          <li key={notice.slug}>
            <Card tone="plain" className="h-full">
              <p className="flex items-center gap-2 text-sm font-medium text-text-muted">
                <CalendarDays
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary"
                />
                <time dateTime={notice.publishedAt}>
                  {formatDate(notice.publishedAt)}
                </time>
              </p>
              <p className="mt-3">
                <AppLink href={`/news/${notice.slug}`} className={resultLink}>
                  {notice.title}
                </AppLink>
              </p>
              <p className="mt-2 text-text-muted">{notice.excerpt}</p>
            </Card>
          </li>
        ))}
      </Group>

      <Group
        id="results-documents"
        title={ui.searchDocuments}
        count={documents.length}
      >
        {documents.map((file) => {
          const details = fileDetails(file.fileType, file.fileSizeKb);
          return (
            <li key={file.id}>
              <Card tone="plain" className="flex h-full items-center gap-4">
                <IconTile icon={FileText} size="sm" />
                <div className="min-w-0 flex-1">
                  <AppLink href={file.url} newTab className={resultLink}>
                    {file.title}
                    {details && (
                      <span className="font-sans text-base font-normal text-text-muted">
                        {" "}
                        ({details})
                      </span>
                    )}
                  </AppLink>
                  <p className="mt-1 text-sm text-text-muted">
                    {file.category}
                  </p>
                </div>
                <Download
                  aria-hidden="true"
                  className="size-5 shrink-0 text-text-muted max-sm:hidden"
                />
              </Card>
            </li>
          );
        })}
      </Group>
    </>
  );
}

// The page reads the query from the address, so it is worked out on each
// request. It has no loading state of its own: the boundary in the root layout
// makes the server send it complete, which is what lets search work without
// JavaScript. Next.js is told that this page is not expected to appear at once.
export const instant = false;

export default async function SearchPage({
  searchParams,
}: PageProps<"/search">) {
  const page = (await getContent()).pages.search;

  return (
    <>
      <PageHeader
        title={page.title}
        crumbs={[{ label: page.title, href: "/search" }]}
      />
      {/* The tint reaches down to the footer, however short the page. */}
      <div className="flex-1 bg-surface">
        <Container className="py-8 lg:py-12">
          <Results searchParams={searchParams} />
        </Container>
      </div>
    </>
  );
}
