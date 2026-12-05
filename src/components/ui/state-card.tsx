import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { IconTile } from "./icon-tile";

type Props = {
  icon: LucideIcon;
  title: string;
  /**
   * What the title is: the page's own heading (`h1`) on the not-found and
   * error pages, or a heading inside a page for a list with nothing in it:
   * `h2` under the page's heading, `h3` under a section's.
   */
  titleAs?: "h1" | "h2" | "h3";
  /** One or two plain sentences on what to do next. */
  text?: ReactNode;
  /** Buttons, links or a search field, under the text. */
  children?: ReactNode;
  className?: string;
};

/**
 * A centred card for a page or a list that has nothing to show: no documents
 * yet, no search results, a missing page or a failure. It sits on a tinted
 * section. The layout follows the design made in Google Stitch.
 */
export function StateCard({
  icon,
  title,
  titleAs: Title = "h2",
  text,
  children,
  className,
}: Props) {
  const isPage = Title === "h1";

  return (
    <div
      className={cx(
        "mx-auto flex w-full max-w-2xl flex-col items-center rounded-3xl border border-border bg-bg p-8 text-center shadow-card sm:p-12",
        className,
      )}
    >
      <IconTile icon={icon} size="lg" />
      <Title className={cx("mt-6", isPage ? "text-h1" : "text-h3")}>
        {title}
      </Title>
      {text && (
        <p className={cx("mt-3 max-w-md text-text-muted", isPage && "text-lg")}>
          {text}
        </p>
      )}
      {children && <div className="mt-8 w-full">{children}</div>}
    </div>
  );
}

/** The row of buttons at the foot of a state card. */
export function StateActions({ children }: { children: ReactNode }) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-3">
      {children}
    </ul>
  );
}
