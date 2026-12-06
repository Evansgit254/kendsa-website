import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Callout } from "@/components/home/callout";
import { FeaturedLinks } from "@/components/home/featured-links";
import { LatestNoticesList } from "@/components/home/latest-notices";
import { ServicesGrid } from "@/components/home/services-grid";
import { TrustCards } from "@/components/home/trust-cards";

// A section with nothing to show renders nothing at all, so it leaves no gap
// on the page (spec section 6.1).
describe("home page sections with no content", () => {
  it("hides the callout when it is null", () => {
    expect(Callout({ callout: null })).toBeNull();
  });

  it("hides the featured links when they are null or empty", () => {
    expect(FeaturedLinks({ featured: null })).toBeNull();
    expect(FeaturedLinks({ featured: { heading: "x", items: [] } })).toBeNull();
  });

  it("hides the latest notices when there are none", () => {
    expect(LatestNoticesList({ heading: "x", notices: [] })).toBeNull();
  });

  it("hides the services grid and the trust cards when they are empty", () => {
    expect(ServicesGrid({ heading: "x", services: [] })).toBeNull();
    expect(TrustCards({ trust: { heading: "x", cards: [] } })).toBeNull();
  });
});

describe("home page sections with content", () => {
  it("shows the callout when it has content", () => {
    const callout = {
      heading: "Heading",
      text: "Text",
      link: { label: "Read", href: "/news" },
    };
    expect(Callout({ callout })).not.toBeNull();
  });
});

describe("the large first card of the services grid", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  const services = (image?: { id: string; alt: string }) =>
    Array.from({ length: 5 }, (_, index) => ({
      slug: `service-${index + 1}`,
      title: `Service ${index + 1}`,
      summary: "One line.",
      description: "",
      ...(index === 0 && image ? { image } : {}),
    }));

  // With no Cloudinary account named, a picture is a plain block that
  // carries its description.
  const render = (image?: { id: string; alt: string }) => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    return renderToStaticMarkup(
      <ServicesGrid heading="What we do" services={services(image)} />,
    );
  };

  it("shows the first service's poster, and only there", () => {
    const html = render({ id: "site/poster", alt: "The poster" });
    expect(html.match(/aria-label="The poster"/g)).toHaveLength(1);
    expect(html.indexOf("The poster")).toBeLessThan(html.indexOf("Service 2"));
  });

  it("has no picture when the first service has none", () => {
    const html = render();
    expect(html).not.toContain('role="img"');
    expect(html).toContain("Service 1");
  });

  it("ignores a poster on any other service", () => {
    const list = services();
    const withPoster = list.map((service, index) =>
      index === 2
        ? { ...service, image: { id: "site/poster", alt: "The poster" } }
        : service,
    );
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    const html = renderToStaticMarkup(
      <ServicesGrid heading="What we do" services={withPoster} />,
    );
    expect(html).not.toContain("The poster");
  });
});
