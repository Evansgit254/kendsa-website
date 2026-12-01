// Search engine helpers. Server-side only: they read environment variables by
// name at run time, which does not work in code sent to the browser.

import type { Metadata } from "next";

type Env = Record<string, string | undefined>;

/**
 * The indexing switch (spec section 11.4). Search engines are let in only when
 * ALLOW_INDEXING is exactly "true", which is set on Vercel's Production
 * environment on launch day. Anything else keeps them out.
 */
export function isIndexingAllowed(env: Env = process.env): boolean {
  return env.ALLOW_INDEXING === "true";
}

/**
 * The site's own address, with no trailing slash. NEXT_PUBLIC_SITE_URL wins.
 * Without it, a Vercel deployment uses the project's production address, and
 * everything else uses localhost.
 */
export function getSiteUrl(env: Env = process.env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) return `https://${vercelHost}`;

  return "http://localhost:3000";
}

/** A path on this site as a full address. */
export function absoluteUrl(path: string, env: Env = process.env): string {
  return `${getSiteUrl(env)}${path === "/" ? "" : path}`;
}

/** For pages that are never indexed, such as /search and /styleguide. */
export const NO_INDEX: Metadata["robots"] = { index: false, follow: false };

/** The robots instruction every other page inherits from the root layout. */
export function siteRobots(env: Env = process.env): Metadata["robots"] {
  return isIndexingAllowed(env) ? { index: true, follow: true } : NO_INDEX;
}

/**
 * The Google Analytics measurement ID, or null when analytics must not load
 * (spec section 11.5). It loads only on the launched site, so that visits to
 * the staging site are not counted.
 */
export function analyticsId(env: Env = process.env): string | null {
  const id = env.NEXT_PUBLIC_GA_ID?.trim();
  return id && isIndexingAllowed(env) ? id : null;
}

/** True for text the client has not supplied yet. */
export function isPlaceholder(text: string | null | undefined): boolean {
  return /\[\[TODO:/.test(text ?? "");
}

/**
 * Text that is fit to hand to a search engine: trimmed, and undefined when it
 * is empty or still a placeholder. A missing description is better than one
 * that says what is missing.
 */
export function realText(text: string | null | undefined): string | undefined {
  const value = text?.trim();
  return value && !isPlaceholder(value) ? value : undefined;
}

type PageMetadata = {
  /** The page's name. The layout adds " | KENDSA". */
  title: string;
  /** The organisation's full name, from the site content. */
  siteName: string;
  description?: string;
  /** The page's own address on the site, such as /about. */
  path: string;
  /** Extra Open Graph fields, such as the type and dates of an article. */
  openGraph?: Metadata["openGraph"];
  /**
   * True when the page has its own opengraph-image file, as a notice does.
   * Otherwise the page uses the site's default share image.
   */
  hasOwnShareImage?: boolean;
};

/** The default share image, made by src/app/opengraph-image.tsx. */
const defaultShareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
};

/**
 * A page's title, description, canonical address and share preview (spec
 * section 11.1). Every page builds its metadata with this, because the share
 * preview fields do not carry over from the layout once a page sets one.
 */
export function pageMetadata({
  title,
  siteName,
  description,
  path,
  openGraph,
  hasOwnShareImage = false,
}: PageMetadata): Metadata {
  const text = realText(description);
  // The layout's share image is dropped along with its other share preview
  // fields, so it is named again here. A page with its own image file must not
  // have the field at all, or its file is passed over.
  const images = hasOwnShareImage
    ? {}
    : { images: [{ ...defaultShareImage, alt: siteName }] };
  return {
    title,
    description: text,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: text,
      url: path,
      siteName,
      locale: "en_KE",
      type: "website",
      ...images,
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: text,
      ...images,
    },
  };
}
