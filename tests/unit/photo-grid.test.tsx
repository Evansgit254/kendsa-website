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

  it("leaves out any photo after the fourth", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const html = renderToStaticMarkup(<PhotoGrid photos={photos(6)} />);
    expect(tiles(html)).toBe(4);
    expect(html).not.toContain("Photo 5");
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
