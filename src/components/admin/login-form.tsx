"use client";

import { useActionState } from "react";
import { signInAction } from "@/lib/admin/actions";
import type { FormState } from "@/lib/admin/forms";
import { FormMessage, TextInput } from "./fields";
import { SubmitButton } from "./submit-button";

const initial: FormState = {};

export function LoginForm() {
  const [state, action] = useActionState(signInAction, initial);

  return (
    <form action={action} className="space-y-5">
      <FormMessage state={state} />
      <TextInput
        id="email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="username"
        defaultValue={state.values?.email}
        required
      />
      <TextInput
        id="password"
        name="password"
        type="password"
        label="Password"
        autoComplete="current-password"
        required
      />
      <SubmitButton className="w-full">Sign in</SubmitButton>
    </form>
  );
}
