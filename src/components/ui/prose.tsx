import type { ComponentProps } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { AppLink } from "./app-link";

function ProseLink({ href, children }: ComponentProps<"a">) {
  return <AppLink href={href ?? "#"}>{children}</AppLink>;
}

/** A wide table scrolls inside its own box, which the keyboard can reach. */
function ProseTable({ children }: ComponentProps<"table">) {
  return (
    <div
      className="table-scroll"
      role="region"
      aria-label={ui.table}
      tabIndex={0}
    >
      <table>{children}</table>
    </div>
  );
}

/**
 * Renders Markdown: headings, paragraphs, lists, links, bold, italics, quotes
 * and tables. Raw HTML and images in the text are left out. A top-level
 * heading becomes an H2, because every page already has its one H1.
 */
export function Prose({
  markdown,
  className,
}: {
  markdown: string;
  className?: string;
}) {
  return (
    <div className={cx("prose", className)}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        disallowedElements={["img"]}
        components={{ a: ProseLink, table: ProseTable, h1: "h2" }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
