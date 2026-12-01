// Helpers for the navigation: which link is the current page, and which menu
// holds it.

import type { Link, NavItem } from "@/content/types";

export type NavMenu = { label: string; children: Link[] };

export function isMenu(item: NavItem): item is NavMenu {
  return "children" in item;
}

/**
 * The path part of a site address, with no query, hash or trailing slash.
 * Returns null for anything that is not a path on this site, such as a full
 * URL, a mailto: link or a tel: link.
 */
export function pathOf(href: string): string | null {
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  const path = href.split(/[?#]/)[0].replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

/**
 * True when the link is the page being shown. A link to a part of a page, such
 * as /about#history, never counts, so that only one link claims the page.
 */
export function isCurrentPage(href: string, pathname: string): boolean {
  if (href.includes("#")) return false;
  const path = pathOf(href);
  return path !== null && path === pathOf(pathname);
}

/**
 * True when the page being shown is the link's page or sits under it, as
 * /news/some-notice sits under /news. The home page only matches itself.
 */
export function isInSection(href: string, pathname: string): boolean {
  const base = pathOf(href);
  const current = pathOf(pathname);
  if (base === null || current === null) return false;
  if (base === "/") return current === "/";
  return current === base || current.startsWith(`${base}/`);
}

/** True when one of the menu's links leads to the page being shown. */
export function menuHoldsCurrent(menu: NavMenu, pathname: string): boolean {
  return menu.children.some((child) => isInSection(child.href, pathname));
}

export type LinkKind = "internal" | "external" | "contact";

/** How a link should be rendered. */
export function linkKind(href: string): LinkKind {
  if (/^(mailto:|tel:)/i.test(href)) return "contact";
  return pathOf(href) === null && !href.startsWith("#")
    ? "external"
    : "internal";
}
