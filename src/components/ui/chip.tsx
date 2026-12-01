import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** A small label, such as "Latest" on the newest notice. */
export function Chip({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold tracking-wide text-on-accent uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
