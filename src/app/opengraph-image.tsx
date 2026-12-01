import { site } from "@/content/site";
import { shareImage, shareImageSize, shareImageType } from "@/lib/share-image";

// The default share preview, used by every page that has no image of its own.
export const alt = site.name;
export const size = shareImageSize;
export const contentType = shareImageType;

export default function Image() {
  return shareImage({ title: site.name });
}
