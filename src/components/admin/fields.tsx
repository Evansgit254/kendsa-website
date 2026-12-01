// The form controls of the admin dashboard. They hold no state, so both
// server-rendered pages and client forms use them.

import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { FormState } from "@/lib/admin/forms";

export const controlClass =
  "min-h-11 w-full rounded-md border border-text-muted bg-bg px-3 py-2 text-text aria-invalid:border-2 aria-invalid:border-accent";

type ShellProps = {
  id: string;
  label: string;
  help?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/** A label, the control, a line of help and, when there is one, the problem. */
export function FieldShell({
  id,
  label,
  help,
  error,
  required,
  className,
  children,
}: ShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-semibold">
        {label}
        {required && (
          <span className="font-normal text-text-muted"> (needed)</span>
        )}
      </label>
      {help && (
        <p id={`${id}-help`} className="mt-0.5 text-sm text-text-muted">
          {help}
        </p>
      )}
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      )}
    </div>
  );
}

/** The ids of the help and the problem lines, for aria-describedby. */
export function describedBy(id: string, help?: string, error?: string) {
  const ids = [help && `${id}-help`, error && `${id}-error`].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

type InputProps = Omit<ComponentProps<"input">, "id" | "className"> & {
  id: string;
  label: string;
  help?: string;
  error?: string;
  className?: string;
};

export function TextInput({
  id,
  label,
  help,
  error,
  required,
  className,
  ...rest
}: InputProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      help={help}
      error={error}
      required={required}
      className={className}
    >
      <input
        id={id}
        type="text"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        className={controlClass}
        {...rest}
      />
    </FieldShell>
  );
}

type AreaProps = Omit<ComponentProps<"textarea">, "id" | "className"> & {
  id: string;
  label: string;
  help?: string;
  error?: string;
  className?: string;
};

export function TextArea({
  id,
  label,
  help,
  error,
  required,
  className,
  ...rest
}: AreaProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      help={help}
      error={error}
      required={required}
      className={className}
    >
      <textarea
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        className={cx(controlClass, "leading-relaxed")}
        {...rest}
      />
    </FieldShell>
  );
}

type SelectProps = Omit<ComponentProps<"select">, "id" | "className"> & {
  id: string;
  label: string;
  help?: string;
  error?: string;
  options: { value: string; label: string }[];
  className?: string;
};

export function SelectField({
  id,
  label,
  help,
  error,
  required,
  options,
  className,
  ...rest
}: SelectProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      help={help}
      error={error}
      required={required}
      className={className}
    >
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, help, error)}
        className={controlClass}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

type CheckProps = Omit<ComponentProps<"input">, "id" | "type" | "className"> & {
  id: string;
  label: string;
  help?: string;
  className?: string;
};

export function CheckboxField({
  id,
  label,
  help,
  className,
  ...rest
}: CheckProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold"
      >
        <input
          id={id}
          type="checkbox"
          aria-describedby={help ? `${id}-help` : undefined}
          className="size-5 shrink-0 accent-primary"
          {...rest}
        />
        {label}
      </label>
      {help && (
        <p id={`${id}-help`} className="text-sm text-text-muted">
          {help}
        </p>
      )}
    </div>
  );
}

/** What a Server Action said: a problem is announced at once, a success politely. */
export function FormMessage({
  state,
  className,
}: {
  state: FormState;
  className?: string;
}) {
  if (!state.message) return null;
  return (
    <p
      role={state.ok ? "status" : "alert"}
      className={cx(
        "rounded-md border-l-4 bg-bg p-3 font-semibold",
        state.ok ? "border-primary" : "border-accent",
        className,
      )}
    >
      {state.message}
    </p>
  );
}

/** A line saying that something was done on the page before this one. */
export function DoneNotice({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="mb-6 rounded-md border-l-4 border-primary bg-bg p-3 font-semibold"
    >
      {children}
    </p>
  );
}
