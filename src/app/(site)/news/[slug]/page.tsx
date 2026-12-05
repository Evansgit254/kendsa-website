import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AppLink } from "@/components/ui/app-link";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { ui } from "@/content/ui";
import { getAllNoticeSlugs, getContent, getNoticeBySlug } from "@/lib/data";
import { formatDate, isImageUrl } from "@/lib/format";
import { cloudinaryDisplayUrl, isRemoteUrl } from "@/lib/images";
import { getSiteUrl, pageMetadata } from "@/lib/seo";
import { newsArticleLd } from "@/lib/structured-data";
import { CategoryLabel } from "../notices-listing";

// Each notice is a complete, cached page. A notice added after the last build
// is built on its first visit, and an unknown, unpublished or future-dated
// slug gets a real 404 response.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const slugs = await getAllNoticeSlugs();
  // Next.js needs at least one entry. With no notices yet, this one is listed
  // and correctly builds as "not found".
  if (slugs.length === 0) return [{ slug: "no-notices-yet" }];
  return slugs.map(({ slug }) => ({ slug }));
}

type Props = PageProps<"/news/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ site }, found] = await Promise.all([
    getContent(),
    getNoticeBySlug((await params).slug),
  ]);
  if (!found) return {};
  const { notice } = found;
  return pageMetadata({
    title: notice.title,
    siteName: site.name,
    description: notice.excerpt,
    path: `/news/${notice.slug}`,
    hasOwnShareImage: true,
    openGraph: {
      type: "article",
      publishedTime: notice.publishedAt,
      modifiedTime: notice.updatedAt,
    },
  });
}

const neighbourLink =
  "border-border hover:border-primary flex h-full flex-col gap-1 rounded-2xl border p-5";

export default async function NoticePage({ params }: Props) {
  const [{ pages, site }, found] = await Promise.all([
    getContent(),
    getNoticeBySlug((await params).slug),
  ]);
  if (!found) notFound();

  const { notice, previous, next } = found;
  const attachment = notice.attachmentUrl;
  const attachmentIsImage = attachment !== null && isImageUrl(attachment);

  return (
    <article>
      <JsonLd data={newsArticleLd(notice, site, getSiteUrl())} />
      <PageHeader
        title={notice.title}
        crumbs={[
          { label: pages.news.title, href: "/news" },
          { label: notice.title, href: `/news/${notice.slug}` },
        ]}
      />
      <Container className="py-10 lg:py-16">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-text-muted">
          <time dateTime={notice.publishedAt}>
            {formatDate(notice.publishedAt)}
          </time>
          <CategoryLabel>{notice.category}</CategoryLabel>
        </p>

        <Prose markdown={notice.body} className="mt-6" />

        {attachment && (
          <p className="mt-8">
            <AppLink href={attachment} newTab className={buttonClasses()}>
              <Download aria-hidden="true" className="size-5 shrink-0" />
              {notice.attachmentLabel ?? ui.downloadAttachment}
            </AppLink>
          </p>
        )}

        {attachment && attachmentIsImage && (
          // The width and height are a starting shape for a portrait poster.
          // The image keeps its own proportions once it has loaded.
          <Image
            src={
              isRemoteUrl(attachment)
                ? cloudinaryDisplayUrl(attachment, 1400)
                : attachment
            }
            alt={notice.attachmentLabel ?? notice.title}
            width={1200}
            height={1600}
            sizes="(min-width: 768px) 672px, 100vw"
            // An image on another site is served by that site as it is.
            unoptimized={isRemoteUrl(attachment)}
            className="mt-8 h-auto w-full max-w-[70ch] rounded-2xl border border-border"
          />
        )}

        <nav
          aria-label={ui.noticeNav}
          className="mt-12 max-w-3xl border-t border-border pt-8"
        >
          {(previous || next) && (
            <ul className="grid gap-4 sm:grid-cols-2">
              <li>
                {previous && (
                  <AppLink
                    href={`/news/${previous.slug}`}
                    rel="prev"
                    className={neighbourLink}
                  >
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-text-muted">
                      <ArrowLeft aria-hidden="true" className="size-4" />
                      {ui.olderNotice}
                    </span>
                    <span className="font-semibold">{previous.title}</span>
                  </AppLink>
                )}
              </li>
              <li>
                {next && (
                  <AppLink
                    href={`/news/${next.slug}`}
                    rel="next"
                    className={neighbourLink}
                  >
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-text-muted sm:justify-end">
                      {ui.newerNotice}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                    <span className="font-semibold sm:text-right">
                      {next.title}
                    </span>
                  </AppLink>
                )}
              </li>
            </ul>
          )}
          <p className="mt-6">
            <AppLink
              href="/news"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
            >
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
              {ui.backToNotices}
            </AppLink>
          </p>
        </nav>
      </Container>
    </article>
  );
}
