import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { AppLink } from "./app-link";

type Tone = "surface" | "plain";

const shell = "rounded-2xl border border-border p-6";

const tones: Record<Tone, string> = {
  surface: "bg-surface",
  // For cards that sit on a tinted section.
  plain: "bg-bg shadow-card",
};

type CardProps = {
  tone?: Tone;
  className?: string;
  children: ReactNode;
};

export function Card({ tone = "surface", className, children }: CardProps) {
  return <div className={cx(shell, tones[tone], className)}>{children}</div>;
}

type LinkCardProps = CardProps & { href: string };

/** A card that is one link. It lifts slightly on hover. */
export function LinkCard({
  href,
  tone = "surface",
  className,
  children,
}: LinkCardProps) {
  return (
    <AppLink
      href={href}
      className={cx(
        shell,
        tones[tone],
        "block h-full transition hover:-translate-y-0.5 hover:border-primary hover:shadow-float motion-reduce:transform-none",
        className,
      )}
    >
      {children}
    </AppLink>
  );
}

/**
 * The two-digit number on a numbered card, in a small tile where other sites
 * would put an icon. It is decoration: the cards sit in a list, which already
 * gives their order to screen readers. `onBrand` is for a card on the deep
 * green brand surface.
 */
export function CardNumber({
  value,
  tone = "tint",
}: {
  value: number;
  tone?: "tint" | "onBrand";
}) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-flex size-12 items-center justify-center rounded-xl font-display text-lg leading-none font-extrabold tabular-nums",
        tone === "onBrand"
          ? "bg-on-brand/15 text-on-brand"
          : "bg-primary/10 text-primary",
      )}
    >
      {String(value).padStart(2, "0")}
    </span>
  );
}
