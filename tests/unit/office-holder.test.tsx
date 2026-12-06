import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  HolderPortrait,
  OfficeHolder,
  widensWhenBiographyOpen,
} from "@/components/ui/office-holder";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

// With no Cloudinary account named, a portrait is a plain block that carries
// its description.
const render = (holder: Parameters<typeof OfficeHolder>[0]["holder"]) => {
  vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
  vi.spyOn(console, "warn").mockImplementation(() => {});
  return renderToStaticMarkup(<OfficeHolder holder={holder} />);
};

describe("OfficeHolder", () => {
  it("shows a name alone when that is all there is", () => {
    const html = render({ name: "An Example Person" });
    expect(html).toContain("An Example Person");
    expect(html).not.toContain('role="img"');
    expect(html).not.toContain("<details");
  });

  it("shows the line under the name, and leaves the portrait to the card", () => {
    const html = render({
      name: "An Example Person",
      note: "Chair of an example committee",
      image: { id: "people/example", alt: "Portrait of An Example Person" },
    });
    expect(html).toContain("Chair of an example committee");
    expect(html).not.toContain('role="img"');
  });

  it("keeps the biography closed until it is asked for", () => {
    const html = render({
      name: "An Example Person",
      bio: "#### Early years\n\nA line of the biography.\n\n> A closing line.",
    });
    expect(html).toMatch(/<details[^>]*>/);
    expect(html).not.toMatch(/<details[^>]*\sopen/);
    // The control names the person for people who cannot see the card.
    const summary = html.slice(
      html.indexOf("<summary"),
      html.indexOf("</summary>"),
    );
    expect(summary).toContain("Read biography");
    expect(summary).toContain(": An Example Person");
    expect(html).toContain("<h4>Early years</h4>");
    expect(html).toContain("<blockquote>");
  });

  it("leaves out a biography and a line that are only spaces", () => {
    const html = render({ name: "An Example Person", note: "  ", bio: " \n " });
    expect(html).not.toContain("<details");
    expect(html.match(/<p/g)).toHaveLength(1);
  });

  it("names the class that widens a card while its biography is open", () => {
    expect(widensWhenBiographyOpen).toBe("has-[details[open]]:col-span-full");
  });
});

describe("HolderPortrait", () => {
  it("is a square that carries the portrait's description", () => {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const html = renderToStaticMarkup(
      <HolderPortrait
        image={{ id: "people/example", alt: "Portrait of An Example Person" }}
      />,
    );
    expect(html).toContain('aria-label="Portrait of An Example Person"');
    expect(html).toContain("aspect-square");
    // It stays a portrait when its card takes the whole row.
    expect(html).toContain("max-w-80");
  });
});
