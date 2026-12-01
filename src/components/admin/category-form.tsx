"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/admin/forms";
import { FormMessage, TextInput } from "./fields";
import { SubmitButton } from "./submit-button";

type Action = (state: FormState, form: FormData) => Promise<FormState>;

/** Stands in for the delete action on the form that adds a category. */
const noAction: Action = async () => ({});

/**
 * One category's name and position. With `remove`, it also offers to delete
 * the category, which the server allows only while it holds no documents.
 */
export function CategoryForm({
  id,
  save,
  remove,
  initial,
  documents,
}: {
  /** Unique on the page: there is one form for each category. */
  id: string;
  save: Action;
  remove?: Action;
  initial: { name: string; sortOrder: string };
  /** How many documents the category holds. */
  documents?: number;
}) {
  const [state, saveAction] = useActionState(save, {});
  const [removeState, removeAction] = useActionState<FormState, FormData>(
    remove ?? noAction,
    {},
  );
  const errors = state.errors ?? {};
  const isNew = !remove;

  return (
    <div className="space-y-3">
      <FormMessage state={removeState.message ? removeState : state} />
      <form
        action={saveAction}
        className="grid items-end gap-4 sm:grid-cols-[1fr_8rem_auto]"
      >
        <TextInput
          id={`${id}-name`}
          name="name"
          label={isNew ? "Name of the new category" : "Name"}
          defaultValue={state.values?.name ?? initial.name}
          maxLength={80}
          error={errors.name}
          required
        />
        <TextInput
          id={`${id}-order`}
          name="sortOrder"
          label="Position"
          defaultValue={state.values?.sortOrder ?? initial.sortOrder}
          inputMode="numeric"
          error={errors.sortOrder}
        />
        <SubmitButton variant={isNew ? "primary" : "secondary"}>
          {isNew ? "Add category" : "Save"}
        </SubmitButton>
      </form>
      {remove && (
        <form action={removeAction} className="flex items-center gap-3">
          <p className="text-sm text-text-muted">
            {documents === 0
              ? "No documents."
              : `${documents} document${documents === 1 ? "" : "s"}.`}
          </p>
          {documents === 0 && (
            <button
              type="submit"
              className="min-h-11 rounded-md px-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Delete this category
            </button>
          )}
        </form>
      )}
    </div>
  );
}
