import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PhotoGrid } from "@/components/ui/photo-grid";

// With no Cloudinary account named, each photo is a plain block that carries
// its description, which is enough to count the tiles.
const photos = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: `site/photo-${index + 1}`,
    alt: `Photo ${index + 1}`,
  }));

const tiles = (html: string) => html.match(/<li/g)?.length ?? 0;

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("PhotoGrid", () => {
  it("shows nothing when there are no photos", () => {
    expect(PhotoGrid({ photos: [] })).toBeNull();
  });

  it("gives each photo a tile, up to four", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    for (const count of [1, 2, 3, 4]) {
      const html = renderToStaticMarkup(<PhotoGrid photos={photos(count)} />);
      expect(tiles(html)).toBe(count);
      expect(html).toContain(`aria-label="Photo ${count}"`);
    }
  });

  it("puts any photo after the fourth under More photos", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const html = renderToStaticMarkup(
      <PhotoGrid photos={photos(6)} title="An event" />,
    );
    // Four laid out together, then two more behind the button.
    expect(tiles(html)).toBe(6);
    const [set, rest] = html.split("<details");
    expect(tiles(set)).toBe(4);
    expect(set).not.toContain("Photo 5");
    expect(rest).toContain("More photos (2)");
    // The event's name tells one button from another on a screen reader.
    expect(rest).toContain(": An event</span>");
    expect(rest).toContain('aria-label="Photo 5"');
    expect(rest).toContain('aria-label="Photo 6"');
  });

  it("has no More photos button with four photos or fewer", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const html = renderToStaticMarkup(<PhotoGrid photos={photos(4)} />);
    expect(html).not.toContain("<details");
  });

  it("makes the first photo the large one from four photos down to three", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    for (const count of [3, 4]) {
      const html = renderToStaticMarkup(<PhotoGrid photos={photos(count)} />);
      const first = html.slice(html.indexOf("<li"), html.indexOf("</li>"));
      expect(first).toContain("md:row-span-2");
      expect(first).toContain("Photo 1");
    }
  });
});
