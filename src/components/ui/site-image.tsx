import Image from "next/image";
import { CldImage } from "next-cloudinary";
import type { Img } from "@/content/types";

type Props = {
  image: Img;
  /** The size the image is requested at. Its ratio is the shape it is cropped to. */
  width: number;
  height: number;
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

  return (
    <CldImage
      src={image.id}
      alt={image.alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      crop="fill"
      gravity="auto"
      className={className}
    />
  );
}
