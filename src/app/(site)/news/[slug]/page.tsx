import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Download,
  LayoutGrid,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AppLink } from "@/components/ui/app-link";
import { buttonClasses } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { conference } from "@/content/home";
import { ui } from "@/content/ui";
import { getAllNoticeSlugs, getContent, getNoticeBySlug } from "@/lib/data";
import { formatDate, isImageUrl } from "@/lib/format";
import { cloudinaryDisplayUrl, isRemoteUrl } from "@/lib/images";
import { getSiteUrl, pageMetadata } from "@/lib/seo";
import { eventLd, newsArticleLd } from "@/lib/structured-data";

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
  const metadata = pageMetadata({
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
  // A title that names KENDSA already does not need it again at the end.
  return notice.title.includes(site.shortName)
    ? { ...metadata, title: { absolute: notice.title } }
    : metadata;
}

const neighbourLink =
  "border-border bg-bg shadow-card hover:border-primary flex h-full flex-col gap-2 rounded-2xl border p-5";
const neighbourLabel = "text-label text-text-muted flex items-center gap-1.5";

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
    <article className="flex flex-1 flex-col">
      <JsonLd data={newsArticleLd(notice, site, getSiteUrl())} />
      {notice.slug === conference.noticeSlug && (
        <JsonLd data={eventLd(conference, notice, site, getSiteUrl())} />
      )}
      <PageHeader
        narrow
        title={notice.title}
        crumbs={[
          { label: pages.news.title, href: "/news" },
          { label: notice.title, href: `/news/${notice.slug}` },
        ]}
      />
      {/* One narrow, centred column on a tinted page, as Stitch drew it: the
          text in a card, the poster in a card of its own, then the way on. */}
      <div className="flex-1 bg-surface">
        <Container className="py-8 lg:py-12">
          <div className="mx-auto max-w-4xl space-y-6 lg:space-y-8">
            <div className="rounded-3xl border border-border bg-bg p-6 shadow-card md:p-10">
              <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border pb-5 text-sm font-semibold text-text-muted">
                <span className="flex items-center gap-2">
                  <CalendarDays
                    aria-hidden="true"
                    className="size-5 shrink-0 text-primary"
                  />
                  <time dateTime={notice.publishedAt}>
                    {formatDate(notice.publishedAt)}
                  </time>
                </span>
                <Chip tone="tint">{notice.category}</Chip>
              </p>

              <Prose markdown={notice.body} className="prose-notice mt-6" />

              {attachment && (
                <p className="mt-8">
                  <AppLink href={attachment} newTab className={buttonClasses()}>
                    <Download aria-hidden="true" className="size-5 shrink-0" />
                    {notice.attachmentLabel ?? ui.downloadAttachment}
                  </AppLink>
                </p>
              )}
            </div>

            {attachment && attachmentIsImage && (
              <div className="rounded-3xl border border-border bg-bg p-4 shadow-card md:p-6">
                {/* The width and height are a starting shape for a portrait
                    poster. The image keeps its own proportions once it has
                    loaded. */}
                <Image
                  src={
                    isRemoteUrl(attachment)
                      ? cloudinaryDisplayUrl(attachment, 1400)
                      : attachment
                  }
                  alt={notice.attachmentLabel ?? notice.title}
                  width={1200}
                  height={1600}
                  sizes="(min-width: 768px) 576px, 100vw"
                  // An image on another site is served by that site as it is.
                  unoptimized={isRemoteUrl(attachment)}
                  className="mx-auto h-auto w-full max-w-xl rounded-2xl"
                />
              </div>
            )}

            <nav aria-label={ui.noticeNav}>
              {(previous || next) && (
                <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6">
                  <li>
                    {previous && (
                      <AppLink
                        href={`/news/${previous.slug}`}
                        rel="prev"
                        className={neighbourLink}
                      >
                        <span className={neighbourLabel}>
                          <ArrowLeft
                            aria-hidden="true"
                            className="size-4 text-primary"
                          />
                          {ui.olderNotice}
                        </span>
                        <span className="font-display leading-snug font-bold">
                          {previous.title}
                        </span>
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
                        <span className={`${neighbourLabel} sm:justify-end`}>
                          {ui.newerNotice}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 text-primary"
                          />
                        </span>
                        <span className="font-display leading-snug font-bold sm:text-right">
                          {next.title}
                        </span>
                      </AppLink>
                    )}
                  </li>
                </ul>
              )}
              <p className="mt-6 text-center">
                <AppLink
                  href="/news"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4 hover:decoration-2"
                >
                  <LayoutGrid aria-hidden="true" className="size-4 shrink-0" />
                  {ui.backToNotices}
                </AppLink>
              </p>
            </nav>
          </div>
        </Container>
      </div>
    </article>
  );
}
