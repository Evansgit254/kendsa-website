import { FileText } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Chip } from "@/components/ui/chip";
import { IconTile } from "@/components/ui/icon-tile";
import { Skeleton } from "@/components/ui/skeleton";
import { StateActions, StateCard } from "@/components/ui/state-card";

describe("StateCard", () => {
  it("gives its title the heading level the page needs", () => {
    const base = { icon: FileText, title: "Nothing here yet" };
    expect(renderToStaticMarkup(<StateCard {...base} />)).toMatch(
      /<h2[^>]*>Nothing here yet<\/h2>/,
    );
    expect(renderToStaticMarkup(<StateCard {...base} titleAs="h1" />)).toMatch(
      /<h1[^>]*>Nothing here yet<\/h1>/,
    );
    expect(renderToStaticMarkup(<StateCard {...base} titleAs="h3" />)).toMatch(
      /<h3[^>]*>Nothing here yet<\/h3>/,
    );
  });

  it("leaves out the text and the ways on when there are none", () => {
    const html = renderToStaticMarkup(
      <StateCard icon={FileText} title="Nothing here yet" />,
    );
    // The icon is drawn with <path>, so look for a whole <p> tag.
    expect(html).not.toMatch(/<p[\s>]/);
    expect(html).not.toContain("<ul");
  });

  it("shows the text, then the ways on as a list", () => {
    const html = renderToStaticMarkup(
      <StateCard
        icon={FileText}
        title="Nothing here yet"
        text="Come back soon."
      >
        <StateActions>
          <li>
            <button type="button">Try again</button>
          </li>
        </StateActions>
      </StateCard>,
    );
    expect(html.indexOf("Come back soon.")).toBeLessThan(html.indexOf("<ul"));
    expect(html).toContain('<button type="button">Try again</button>');
  });
});

describe("decoration", () => {
  it("hides an icon tile from screen readers", () => {
    const html = renderToStaticMarkup(<IconTile icon={FileText} />);
    expect(html).toMatch(/^<span aria-hidden="true"/);
  });

  it("hides a skeleton from screen readers", () => {
    const html = renderToStaticMarkup(<Skeleton className="h-4 w-40" />);
    expect(html).toMatch(/^<span aria-hidden="true"/);
    expect(html).toContain("h-4 w-40");
  });
});

describe("Chip", () => {
  it("is the accent flag unless told otherwise", () => {
    expect(renderToStaticMarkup(<Chip>Latest</Chip>)).toContain("bg-accent");
  });

  it("has a tinted and a filled tone for categories", () => {
    expect(renderToStaticMarkup(<Chip tone="tint">Event</Chip>)).toContain(
      "bg-surface",
    );
    expect(renderToStaticMarkup(<Chip tone="filled">Event</Chip>)).toContain(
      "bg-primary",
    );
  });
});
