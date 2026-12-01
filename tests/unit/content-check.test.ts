import { describe, expect, it } from "vitest";
import { findPlaceholders } from "../../scripts/content-check.mjs";

describe("findPlaceholders", () => {
  it("finds nothing in finished content", () => {
    const text = `export const site = {\n  name: "KENDSA",\n  todo: "TODO later",\n};`;
    expect(findPlaceholders(text)).toEqual([]);
  });

  it("reports a text placeholder with its line", () => {
    const text = `const a = 1;\nconst tagline = "[[TODO: tagline, one short line]]";`;
    expect(findPlaceholders(text)).toEqual([
      { line: 2, kind: "text", match: "[[TODO: tagline, one short line]]" },
    ]);
  });

  it("reports every placeholder on a line", () => {
    const text = `{ label: "[[TODO: one]]", text: "[[TODO: two]]" }`;
    expect(findPlaceholders(text).map((item) => item.match)).toEqual([
      "[[TODO: one]]",
      "[[TODO: two]]",
    ]);
  });

  it("reports a placeholder whose closing brackets are missing", () => {
    expect(findPlaceholders(`"[[TODO: no ending"`)).toHaveLength(1);
  });

  it("reports a placeholder image", () => {
    const text = `image: { id: "/placeholders/hero.svg", alt: "" },`;
    expect(findPlaceholders(text)).toEqual([
      { line: 1, kind: "image", match: "/placeholders/hero.svg" },
    ]);
  });

  it("reports draft wording with the start of its text", () => {
    const text = `tagline: draft("Students, together"),`;
    expect(findPlaceholders(text)).toEqual([
      { line: 1, kind: "draft", match: "Students, together" },
    ]);
  });

  it("reads a draft's text from the next line when the call is wrapped", () => {
    const text = `description: draft(\n  "A student-led association.",\n),`;
    expect(findPlaceholders(text)).toEqual([
      { line: 1, kind: "draft", match: "A student-led association." },
    ]);
  });

  it("reports every draft on a line", () => {
    const text = `{ label: draft("One"), href: "/", title: draft("Two") }`;
    expect(findPlaceholders(text).map((item) => item.match)).toEqual([
      "One",
      "Two",
    ]);
  });

  it("does not count the line that defines draft()", () => {
    const text = `export function draft(text: string): string {\n  return text;\n}`;
    expect(findPlaceholders(text)).toEqual([]);
  });

  it("ignores a Cloudinary public ID", () => {
    expect(findPlaceholders(`image: { id: "site/hero", alt: "x" },`)).toEqual(
      [],
    );
  });
});
