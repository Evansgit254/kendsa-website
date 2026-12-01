import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Prose } from "@/components/ui/prose";

const render = (markdown: string) =>
  renderToStaticMarkup(<Prose markdown={markdown} />);

describe("Prose", () => {
  it("renders headings, lists, emphasis and quotations", () => {
    const html = render(
      "## Heading\n\n- one\n- two\n\n**bold** and *italics*\n\n> quoted",
    );
    expect(html).toContain("<h2>Heading</h2>");
    expect(html).toContain("<li>one</li>");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain("<em>italics</em>");
    expect(html).toContain("<blockquote>");
  });

  it("renders tables", () => {
    const html = render("| A | B |\n| - | - |\n| 1 | 2 |");
    expect(html).toContain("<table>");
    expect(html).toContain("<th>A</th>");
    expect(html).toContain('role="region"');
  });

  it("does not render raw HTML", () => {
    const html = render(
      'Before <script>alert("x")</script> <b class="raw">after</b>\n\n<iframe src="https://example.org"></iframe>\n\n<div onclick="x()">block</div>',
    );
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("<b ");
    expect(html).not.toContain("onclick");
    expect(html).toContain("Before");
  });

  it("does not render images written in the text", () => {
    const html = render("![a picture](https://example.org/a.png)");
    expect(html).not.toContain("<img");
  });

  it("turns a top-level heading into an H2, so the page keeps one H1", () => {
    const html = render("# Top heading");
    expect(html).toContain("<h2>Top heading</h2>");
    expect(html).not.toContain("<h1");
  });

  it("does not turn a javascript: address into a link", () => {
    const html = render("[click](javascript:alert(1))");
    expect(html).not.toContain("javascript:");
  });
});
