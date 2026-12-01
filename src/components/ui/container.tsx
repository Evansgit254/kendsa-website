import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";

/** Centres content at up to 1200px, with the side padding from spec section 10.3. */
export function Container({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cx(
        "mx-auto w-full max-w-site px-4 md:px-6 lg:px-8",
        className,
      )}
      {...rest}
    />
  );
}
