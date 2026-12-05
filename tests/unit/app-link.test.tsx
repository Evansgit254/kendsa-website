import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AppLink } from "@/components/ui/app-link";

const render = (href: string, newTab = false) =>
  renderToStaticMarkup(
    <AppLink href={href} newTab={newTab}>
      Words
    </AppLink>,
  );

// Every link on the site goes through AppLink (spec section 5.6). The built-in
// content may hold no link to another site, so this is checked here and not
// only in a browser.
describe("AppLink", () => {
  it("opens a link to another site in a new tab, safely, and says so", () => {
    const html = render("https://example.org/profile");
    expect(html).toContain('href="https://example.org/profile"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("(opens in a new tab)");
  });

  it("does the same for a file on this site that is marked for a new tab", () => {
    const html = render("/downloads/sample-document.pdf", true);
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("(opens in a new tab)");
  });

  it("leaves phone and email links in the same tab", () => {
    for (const href of ["tel:+254700000000", "mailto:someone@example.org"]) {
      const html = render(href);
      expect(html).toContain(`href="${href}"`);
      expect(html).not.toContain("target=");
      expect(html).not.toContain("new tab");
    }
  });
});
