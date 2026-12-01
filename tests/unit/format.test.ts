import { describe, expect, it } from "vitest";
import {
  excerpt,
  fileDetails,
  formatDate,
  isImageUrl,
  markdownToText,
  nairobiYear,
  telHref,
  truncate,
} from "@/lib/format";

describe("formatDate", () => {
  it("writes dates as 4 Dec 2026", () => {
    expect(formatDate("2026-12-04T09:00:00Z")).toBe("4 Dec 2026");
    expect(formatDate("2027-09-15T09:00:00Z")).toBe("15 Sep 2027");
  });

  it("uses Nairobi time, which is three hours ahead of UTC", () => {
    expect(formatDate("2026-12-31T21:30:00Z")).toBe("1 Jan 2027");
    expect(formatDate("2026-12-31T20:59:00Z")).toBe("31 Dec 2026");
  });
});

describe("nairobiYear", () => {
  it("turns over at midnight in Nairobi", () => {
    expect(nairobiYear(new Date("2026-12-31T20:59:00Z"))).toBe(2026);
    expect(nairobiYear(new Date("2026-12-31T21:00:00Z"))).toBe(2027);
  });
});

describe("telHref", () => {
  it("keeps only the digits and the plus sign", () => {
    expect(telHref("+254 733 973 038")).toBe("tel:+254733973038");
    expect(telHref("0733 973 038")).toBe("tel:0733973038");
  });
});

describe("fileDetails", () => {
  it("joins the type and size", () => {
    expect(fileDetails("PDF", 240)).toBe("PDF, 240 KB");
    expect(fileDetails("pdf", 2048)).toBe("PDF, 2 MB");
    expect(fileDetails("DOCX", 1536)).toBe("DOCX, 1.5 MB");
  });

  it("leaves out what is not known", () => {
    expect(fileDetails("PDF", null)).toBe("PDF");
    expect(fileDetails(null, 240)).toBe("240 KB");
    expect(fileDetails(null, null)).toBeNull();
    expect(fileDetails("  ", 0)).toBeNull();
  });
});

describe("markdownToText", () => {
  it("strips headings, lists, emphasis, links and quotes", () => {
    const markdown = [
      "## Important dates",
      "",
      "- **Venue:** Kisii University",
      "1. First [link](https://example.org) here",
      "> A *quoted* line",
    ].join("\n");
    expect(markdownToText(markdown)).toBe(
      "Important dates Venue: Kisii University First link here A quoted line",
    );
  });

  it("strips tables and raw HTML", () => {
    const markdown = "| A | B |\n| - | - |\n| 1 | 2 |\n\n<b>bold</b>";
    expect(markdownToText(markdown)).toBe("A B 1 2 bold");
  });
});

describe("truncate", () => {
  it("leaves short text alone", () => {
    expect(truncate("Short text.", 160)).toBe("Short text.");
  });

  it("cuts at a word boundary and adds an ellipsis", () => {
    expect(truncate("one two three four", 9)).toBe("one two…");
    expect(truncate("one two, three", 8)).toBe("one two…");
  });

  it("keeps a word that ends exactly at the limit", () => {
    expect(truncate("one two three", 7)).toBe("one two…");
  });

  it("cuts a single long word at the limit", () => {
    expect(truncate("abcdefghij", 4)).toBe("abcd…");
  });
});

describe("excerpt", () => {
  it("uses the summary when there is one", () => {
    expect(excerpt("The summary.", "The **body**.")).toBe("The summary.");
  });

  it("falls back to the start of the body as plain text", () => {
    expect(excerpt(null, "## Heading\n\nThe **body**.")).toBe(
      "Heading The body.",
    );
    expect(excerpt("   ", "Body")).toBe("Body");
  });

  it("keeps the fallback within 160 characters plus the ellipsis", () => {
    const result = excerpt(null, "word ".repeat(100));
    expect(result.endsWith("…")).toBe(true);
    expect(result.length).toBeLessThanOrEqual(161);
  });
});

describe("isImageUrl", () => {
  it("goes by the file extension", () => {
    expect(isImageUrl("https://res.cloudinary.com/x/poster.JPG")).toBe(true);
    expect(isImageUrl("/downloads/poster.png?v=2")).toBe(true);
    expect(isImageUrl("/downloads/form.pdf")).toBe(false);
  });
});
