"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/admin/forms";
import { CheckboxField, FormMessage } from "./fields";
import { SubmitButton } from "./submit-button";

const initial: FormState = {};

/**
 * Deleting cannot be undone, so it asks for a tick first. The server checks
 * the tick too.
 */
export function DeleteForm({
  action,
  what,
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  /** What is being deleted, such as "this notice". */
  what: string;
}) {
  const [state, formAction] = useActionState(action, initial);

  return (
    <form action={formAction} className="space-y-3">
      <FormMessage state={state} />
      <CheckboxField
        id="confirm-delete"
        name="confirm"
        label={`Yes, delete ${what} for good`}
        required
      />
      <SubmitButton variant="secondary">Delete</SubmitButton>
    </form>
  );
}
