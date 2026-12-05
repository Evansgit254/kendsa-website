import type { LucideIcon } from "lucide-react";
import { cx } from "@/lib/cx";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, { tile: string; icon: string }> = {
  sm: { tile: "size-10", icon: "size-5" },
  md: { tile: "size-12", icon: "size-6" },
  lg: { tile: "size-14", icon: "size-7" },
};

type Props = {
  icon: LucideIcon;
  /** `sm` for a row in a list, `md` for a card, `lg` for a state card. */
  size?: Size;
  /** `tint` sits on a white card. `plain` sits on a tinted one. */
  tone?: "tint" | "plain";
  className?: string;
};

/**
 * An icon in a small rounded tile. It is decoration and is hidden from screen
 * readers: the words beside it say what it stands for.
 */
export function IconTile({
  icon: Icon,
  size = "md",
  tone = "tint",
  className,
}: Props) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "flex shrink-0 items-center justify-center rounded-xl text-primary",
        sizes[size].tile,
        tone === "tint" ? "bg-surface" : "bg-bg",
        className,
      )}
    >
      <Icon className={sizes[size].icon} />
    </span>
  );
}
