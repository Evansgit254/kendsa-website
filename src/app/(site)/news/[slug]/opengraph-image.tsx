import { getContent, getNoticeBySlug } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { shareImage, shareImageSize, shareImageType } from "@/lib/share-image";

// A notice's share preview carries its title (spec section 11.1).
export const alt = "";
export const size = shareImageSize;
export const contentType = shareImageType;

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const [{ site }, found] = await Promise.all([
    getContent(),
    getNoticeBySlug((await params).slug),
  ]);
  if (!found) return shareImage({ site, title: site.name });

  const { notice } = found;
  return shareImage({
    site,
    title: notice.title,
    label: `${notice.category} · ${formatDate(notice.publishedAt)}`,
  });
}
