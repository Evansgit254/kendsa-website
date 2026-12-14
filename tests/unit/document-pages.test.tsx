import type { ReactElement, ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppLink } from "@/components/ui/app-link";
import { DocumentPages } from "@/components/ui/document-pages";
import { fullSizeHref } from "@/components/ui/site-image";

const pages = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: `site/page-${index + 1}`,
    alt: `Page ${index + 1}`,
  }));

type Props = { children?: ReactNode; href?: string; newTab?: boolean };

/** Every element in a tree that has not been rendered, depth first. */
function elements(node: ReactNode): ReactElement<Props>[] {
  if (Array.isArray(node)) return node.flatMap(elements);
  if (!node || typeof node !== "object" || !("props" in node)) return [];
  const element = node as ReactElement<Props>;
  return [element, ...elements(element.props.children)];
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("DocumentPages", () => {
  it("shows nothing when the document has no pages", () => {
    expect(
      DocumentPages({ document: { title: "A letter", pages: [] } }),
    ).toBeNull();
  });

  it("says what the document is, then shows each page with its description", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const html = renderToStaticMarkup(
      <DocumentPages document={{ title: "A letter", pages: pages(3) }} />,
    );
    expect(html).toMatch(/<figcaption[^>]*>A letter<\/figcaption>/);
    expect(html.match(/<li/g)).toHaveLength(3);
    expect(html).toContain('aria-label="Page 3"');
    // With no Cloudinary account named, a page has nowhere to open.
    expect(html).not.toContain("<a ");
  });

  it("opens each page full size in a new tab", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "demo");
    const document = { title: "A letter", pages: pages(2) };
    const links = elements(DocumentPages({ document })).filter(
      (element) => element.type === AppLink,
    );
    expect(links).toHaveLength(2);
    for (const [index, link] of links.entries()) {
      expect(link.props.newTab).toBe(true);
      expect(link.props.href).toBe(fullSizeHref(document.pages[index]));
    }
  });
});

describe("fullSizeHref", () => {
  it("is the file itself for a file on the site", () => {
    expect(fullSizeHref({ id: "/brand/a-page.png", alt: "" })).toBe(
      "/brand/a-page.png",
    );
  });

  it("is nothing for a Cloudinary picture while Cloudinary is not set up", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    expect(fullSizeHref({ id: "site/a-page", alt: "" })).toBeNull();
  });

  it("is a copy 1600px wide from Cloudinary once it is", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "demo");
    const href = fullSizeHref({ id: "site/a-page", alt: "" }) ?? "";
    expect(href).toContain("res.cloudinary.com/demo/");
    expect(href).toContain("w_1600");
    expect(href).toContain("site/a-page");
  });
});
