import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type Tone = "accent" | "tint" | "filled";

const tones: Record<Tone, string> = {
  // A flag on one item among others, such as "Latest" on the newest notice.
  accent: "bg-accent px-2.5 py-0.5 text-on-accent uppercase",
  // The kind of thing a card holds, such as a notice's category.
  tint: "bg-surface px-3 py-1 text-primary",
  // The same, on the card that leads a list.
  filled: "bg-primary px-3 py-1 text-on-primary",
};

/** A small rounded label. `tint` needs a white card under it. */
export function Chip({
  tone = "accent",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full text-xs font-semibold tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
