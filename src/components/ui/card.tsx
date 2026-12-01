import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { AppLink } from "./app-link";

type Tone = "surface" | "plain";

const shell = "rounded-lg border border-border p-6";

const tones: Record<Tone, string> = {
  surface: "bg-surface",
  // For cards that sit on a tinted section.
  plain: "bg-bg",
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
        "block h-full transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md motion-reduce:transform-none",
        className,
      )}
    >
      {children}
    </AppLink>
  );
}

/**
 * The two-digit number on a numbered card, where other sites would put an
 * icon. It is decoration: the cards sit in a list, which already gives their
 * order to screen readers.
 */
export function CardNumber({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="block text-3xl leading-none font-bold text-accent tabular-nums"
    >
      {String(value).padStart(2, "0")}
    </span>
  );
}
