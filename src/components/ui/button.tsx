import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { AppLink } from "./app-link";

/** `onDark` is for the footer and other surfaces that are dark in both themes. */
export type ButtonVariant = "primary" | "secondary" | "onDark";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-center font-semibold transition-colors";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary/90",
  secondary:
    "border-2 border-primary text-primary hover:bg-primary hover:text-on-primary",
  onDark: "bg-accent text-on-accent hover:bg-accent/90",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  className?: string,
): string {
  return cx(base, variants[variant], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

/** A link that looks like a button. Most buttons on the site are these. */
export function ButtonLink({
  href,
  variant,
  className,
  children,
}: ButtonLinkProps) {
  return (
    <AppLink href={href} className={buttonClasses(variant, className)}>
      {children}
    </AppLink>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant, className, type, ...rest }: ButtonProps) {
  return (
    <button
      type={type ?? "button"}
      className={buttonClasses(
        variant,
        cx("disabled:cursor-not-allowed disabled:opacity-50", className),
      )}
      {...rest}
    />
  );
}

type TextLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/** A plain link with an arrow, for "read more" style links. */
export function TextLink({ href, className, children }: TextLinkProps) {
  return (
    <AppLink
      href={href}
      className={cx(
        "inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline",
        className,
      )}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </AppLink>
  );
}
