import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ui } from "@/content/ui";
import { getContent, getNoticesPage } from "@/lib/data";
import { NOTICES_PER_PAGE, pageCount, parsePageParam } from "@/lib/pagination";
import { pageMetadata } from "@/lib/seo";
import { NoticesListing } from "../../notices-listing";

// Each page of the list is a complete, cached page. A page number that was not
// built ahead of time is built on its first visit, and one that does not exist
// gets a real 404 response.
export const ensureStatic = "navigation";

/** Pages 2 and up. Page 1 is /news, and /news/page/1 redirects there. */
export async function generateStaticParams() {
  const { total } = await getNoticesPage(1, NOTICES_PER_PAGE);
  const pageTotal = pageCount(total, NOTICES_PER_PAGE);
  // Next.js needs at least one entry. With a single page of notices, page 2
  // is listed and correctly builds as "not found".
  const last = Math.max(pageTotal, 2);
  return Array.from({ length: last - 1 }, (_, index) => ({
    page: String(index + 2),
  }));
}

type Props = PageProps<"/news/page/[page]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePageParam((await params).page);
  if (page === null) return {};
  const { pages, site } = await getContent();
  return pageMetadata({
    title: `${pages.news.title}, ${ui.pageLabel.toLowerCase()} ${page}`,
    description: pages.news.description,
    path: `/news/page/${page}`,
    siteName: site.name,
  });
}

export default async function NewsListPage({ params }: Props) {
  const page = parsePageParam((await params).page);
  if (page === null || page === 1) notFound();
  return <NoticesListing page={page} />;
}
