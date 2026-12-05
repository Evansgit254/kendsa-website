import type { Metadata } from "next";
import { connection } from "next/server";
import { SearchForm } from "@/components/layout/search-form";
import { AppLink } from "@/components/ui/app-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ui } from "@/content/ui";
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
  "text-primary text-lg font-semibold underline-offset-4 hover:underline";

function Group({
  id,
  title,
  count,
  children,
}: {
  id: string;
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  if (count === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-h3">
        {title} <span className="font-normal text-text-muted">({count})</span>
      </h2>
      <ul className="mt-3 divide-y divide-border border-y border-border">
        {children}
      </ul>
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
      <>
        <SearchForm
          id="search-page"
          defaultValue={query}
          className="max-w-xl"
        />
        <p className="mt-4 text-text-muted">{ui.searchPrompt}</p>
      </>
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
      <SearchForm id="search-page" defaultValue={query} className="max-w-xl" />

      <p className="mt-6 text-lg" role="status">
        {ui.resultsFor} <strong>“{query}”</strong>: {total}
      </p>

      {failed && (
        <p className="mt-4 max-w-3xl rounded-r-2xl border-l-4 border-accent bg-surface p-4">
          {ui.searchFailed}
        </p>
      )}

      {total === 0 && !failed && (
        <div className="mt-6 max-w-3xl">
          <p className="font-semibold">{ui.noResults}</p>
          <p className="mt-1 text-text-muted">{ui.noResultsHelp}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {[pages.news, pages.downloads, pages.contact].map(
              (target, index) => (
                <li key={target.title}>
                  <AppLink
                    href={["/news", "/downloads", "/contact"][index]}
                    className={`${resultLink} inline-flex min-h-11 items-center`}
                  >
                    {target.title}
                  </AppLink>
                </li>
              ),
            )}
          </ul>
        </div>
      )}

      <div className="max-w-3xl">
        <Group
          id="results-pages"
          title={ui.searchPages}
          count={pageResults.length}
        >
          {pageResults.map((result) => (
            <li key={result.href} className="py-4">
              <AppLink href={result.href} className={resultLink}>
                {result.title}
              </AppLink>
              <p className="mt-1 text-text-muted">{result.description}</p>
            </li>
          ))}
        </Group>

        <Group
          id="results-notices"
          title={ui.searchNotices}
          count={notices.length}
        >
          {notices.map((notice) => (
            <li key={notice.slug} className="py-4">
              <AppLink href={`/news/${notice.slug}`} className={resultLink}>
                {notice.title}
              </AppLink>
              <p className="mt-1 text-sm text-text-muted">
                <time dateTime={notice.publishedAt}>
                  {formatDate(notice.publishedAt)}
                </time>
              </p>
              <p className="mt-1 text-text-muted">{notice.excerpt}</p>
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
              <li key={file.id} className="py-4">
                <AppLink href={file.url} newTab className={resultLink}>
                  {file.title}
                  {details && (
                    <span className="font-normal text-text-muted">
                      {" "}
                      ({details})
                    </span>
                  )}
                </AppLink>
                <p className="mt-1 text-text-muted">{file.category}</p>
              </li>
            );
          })}
        </Group>
      </div>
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
      <Container className="py-10 lg:py-16">
        <Results searchParams={searchParams} />
      </Container>
    </>
  );
}
