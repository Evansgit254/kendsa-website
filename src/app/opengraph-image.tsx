import { getContent } from "@/lib/data";
import { shareImage, shareImageSize, shareImageType } from "@/lib/share-image";

// The default share preview, used by every page that has no image of its own.
export const alt = "";
export const size = shareImageSize;
export const contentType = shareImageType;

export default async function Image() {
  const { site } = await getContent();
  return shareImage({ site, title: site.name });
}
