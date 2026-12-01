import { AppLink } from "@/components/ui/app-link";
import { TextLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ui } from "@/content/ui";
import { getLatestNotices, type NoticeListItem } from "@/lib/data";
import { formatDate } from "@/lib/format";

type ListProps = {
  heading: string;
  notices: NoticeListItem[];
};

/** The cards themselves. Hidden when there are no notices. */
export function LatestNoticesList({ heading, notices }: ListProps) {
  if (notices.length === 0) return null;

  return (
    <Section data-section="notices">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="text-h2">{heading}</h2>
          <TextLink href="/news">{ui.viewAllNotices}</TextLink>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {notices.map((notice, index) => (
            <li key={notice.slug}>
              <Card className="flex h-full flex-col">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                  <time dateTime={notice.publishedAt}>
                    {formatDate(notice.publishedAt)}
                  </time>
                  {index === 0 && <Chip>{ui.latest}</Chip>}
                </p>
                <h3 className="mt-3 text-lg leading-snug font-semibold">
                  <AppLink
                    href={`/news/${notice.slug}`}
                    className="underline-offset-4 hover:text-primary hover:underline"
                  >
                    {notice.title}
                  </AppLink>
                </h3>
                <p className="mt-auto pt-5">
                  {/* The title is added for screen readers, so that no two
                      links on the page have the same name. */}
                  <TextLink href={`/news/${notice.slug}`}>
                    {ui.readNotice}
                    <span className="sr-only">: {notice.title}</span>
                  </TextLink>
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** Section 6: the three newest published notices, with a link to the full list. */
export async function LatestNotices({ heading }: { heading: string }) {
  const notices = await getLatestNotices(3);
  return <LatestNoticesList heading={heading} notices={notices} />;
}
