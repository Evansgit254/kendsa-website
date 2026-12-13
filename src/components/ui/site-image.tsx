import Image from "next/image";
import { CldImage, getCldImageUrl } from "next-cloudinary";
import type { Img } from "@/content/types";
import { cx } from "@/lib/cx";

let warned = false;

/** Says once, on the server, why Cloudinary photos are missing. */
function warnOnce() {
  if (warned) return;
  warned = true;
  console.warn(
    "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set, so Cloudinary photos are shown as plain blocks.",
  );
}

type Props = {
  image: Img;
  /** The size the image is requested at. Its ratio is the shape it is cropped to. */
  width: number;
  height: number;
  /**
   * "whole" keeps all of the picture, as a poster needs: it is made to fit
   * inside the width and height, and nothing is cut off.
   */
  fit?: "cover" | "whole";
  /** How wide the image is on screen at each breakpoint, for picking a file size. */
  sizes: string;
  /** Only the hero photo sets this (spec section 9.1). */
  preload?: boolean;
  className?: string;
};

/**
 * The one image component (spec section 9.1). A Cloudinary public ID is
 * resized and compressed by Cloudinary. A path, such as a file under
 * /placeholders, goes through the standard Next.js image component, so pages
 * work before Cloudinary is set up.
 */
export function SiteImage({
  image,
  width,
  height,
  sizes,
  fit = "cover",
  preload = false,
  className,
}: Props) {
  if (image.id.startsWith("/")) {
    return (
      <Image
        src={image.id}
        alt={image.alt}
        width={width}
        height={height}
        sizes={sizes}
        preload={preload}
        // The image optimiser does not handle SVG, and has no need to.
        unoptimized={image.id.endsWith(".svg")}
        className={className}
      />
    );
  }

  // A Cloudinary photo cannot be shown until the cloud name is set. A plain
  // block of the same shape keeps the page whole instead of failing.
  if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) {
    warnOnce();
    return (
      <div
        role={image.alt ? "img" : undefined}
        aria-label={image.alt || undefined}
        aria-hidden={image.alt ? undefined : true}
        className={cx("bg-surface", className)}
      />
    );
  }

  return (
    <CldImage
      src={image.id}
      alt={image.alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      crop={fit === "whole" ? "fit" : "fill"}
      gravity={fit === "whole" ? undefined : "auto"}
      className={className}
    />
  );
}

/**
 * Where a picture opens full size, so a certificate or a page can be read:
 * its own file, or a copy from Cloudinary 1600px wide. Null while Cloudinary
 * is not set up, since a Cloudinary picture then has nowhere to open.
 */
export function fullSizeHref(image: Img): string | null {
  if (image.id.startsWith("/")) return image.id;
  if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) return null;
  return getCldImageUrl({ src: image.id, width: 1600 });
}
