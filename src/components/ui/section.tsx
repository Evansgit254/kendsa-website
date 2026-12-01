import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";

type Props = ComponentProps<"section"> & {
  /** A tinted background, to set a section apart from its neighbours. */
  tone?: "plain" | "surface";
};

/** A page section with the vertical spacing from spec section 10.3. */
export function Section({ tone = "plain", className, ...rest }: Props) {
  return (
    <section
      className={cx(
        "py-12 lg:py-20",
        tone === "surface" && "bg-surface",
        className,
      )}
      {...rest}
    />
  );
}
