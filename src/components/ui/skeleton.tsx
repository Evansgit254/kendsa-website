import { cx } from "@/lib/cx";

/**
 * A soft grey block that stands in for content that is on its way. It is
 * decoration: the loading message beside it is what a screen reader hears.
 * Give it a height and a width with `className`. The pulse stops for visitors
 * who have asked their device to reduce motion (globals.css).
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx("block animate-pulse rounded-lg bg-border", className)}
    />
  );
}
