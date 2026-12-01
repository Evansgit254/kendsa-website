"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/lib/admin/actions";
import type { FormState } from "@/lib/admin/forms";
import { MIN_PASSWORD_LENGTH } from "@/lib/admin/password-rules";
import { FormMessage, TextInput } from "./fields";
import { SubmitButton } from "./submit-button";

const initial: FormState = {};

export function PasswordForm() {
  const [state, action] = useActionState(changePasswordAction, initial);
  const errors = state.errors ?? {};

  return (
    <form action={action} className="max-w-md space-y-5">
      <FormMessage state={state} />
      <TextInput
        id="current"
        name="current"
        type="password"
        label="Current password"
        autoComplete="current-password"
        error={errors.current}
        required
      />
      <TextInput
        id="next"
        name="next"
        type="password"
        label="New password"
        help={`At least ${MIN_PASSWORD_LENGTH} characters. A few unrelated words make a good one.`}
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        error={errors.next}
        required
      />
      <TextInput
        id="again"
        name="again"
        type="password"
        label="New password again"
        autoComplete="new-password"
        error={errors.again}
        required
      />
      <SubmitButton>Change password</SubmitButton>
    </form>
  );
}
