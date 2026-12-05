"use client";

import { LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Button, type ButtonVariant } from "@/components/ui/button";

/**
 * A form's button. While the form is being sent it shows a turning mark and
 * cannot be pressed again.
 */
export function SubmitButton({
  children,
  variant,
  className,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant={variant}
      disabled={pending}
      aria-disabled={pending}
      aria-busy={pending}
      className={className}
    >
      {pending && (
        <LoaderCircle
          aria-hidden="true"
          className="size-5 shrink-0 animate-spin"
        />
      )}
      {children}
    </Button>
  );
}
