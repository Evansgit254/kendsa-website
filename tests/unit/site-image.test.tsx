import Image from "next/image";
import { CldImage } from "next-cloudinary";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteImage } from "@/components/ui/site-image";

const base = { width: 1200, height: 900, sizes: "100vw" };

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("SiteImage", () => {
  it("shows a file under /placeholders with the standard image component", () => {
    const element = SiteImage({
      ...base,
      image: { id: "/placeholders/hero.svg", alt: "" },
    });
    expect(element.type).toBe(Image);
    // The image optimiser is not asked to handle an SVG.
    expect(element.props.unoptimized).toBe(true);
    expect(element.props.preload).toBe(false);
  });

  it("sends a Cloudinary public ID to Cloudinary, not to the Next.js optimiser", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "demo");
    const element = SiteImage({
      ...base,
      image: { id: "site/hero", alt: "Students at a conference" },
      preload: true,
    });
    expect(element.type).toBe(CldImage);
    expect(element.props.src).toBe("site/hero");
    expect(element.props.alt).toBe("Students at a conference");
    expect(element.props.preload).toBe(true);
  });

  it("shows a plain block when Cloudinary is not set up, instead of failing", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const element = SiteImage({
      ...base,
      image: { id: "site/hero", alt: "Students at a conference" },
      className: "aspect-4/3",
    });
    expect(element.type).toBe("div");
    expect(element.props.role).toBe("img");
    expect(element.props["aria-label"]).toBe("Students at a conference");
  });
});
