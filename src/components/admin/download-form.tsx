"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/admin/forms";
import { CheckboxField, FormMessage, SelectField, TextInput } from "./fields";
import { SubmitButton } from "./submit-button";

export type DownloadFormValues = {
  categoryId: string;
  title: string;
  fileUrl: string;
  fileType: string;
  fileSizeKb: string;
  sortOrder: string;
  isPublished: boolean;
};

/** The form for a new document or an existing one (spec section 15.1). */
export function DownloadForm({
  action,
  initial,
  categories,
  isNew,
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  initial: DownloadFormValues;
  categories: { value: string; label: string }[];
  isNew: boolean;
}) {
  const [state, formAction] = useActionState(action, {});
  const errors = state.errors ?? {};
  const typed = state.values;
  const value = (name: Exclude<keyof DownloadFormValues, "isPublished">) =>
    typed?.[name] ?? initial[name];
  const isPublished = typed ? typed.isPublished === "on" : initial.isPublished;

  return (
    <form action={formAction} className="space-y-6">
      <FormMessage state={state} />
      <TextInput
        id="title"
        name="title"
        label="Title"
        help="The name visitors see, such as: Membership form 2027."
        defaultValue={value("title")}
        maxLength={200}
        error={errors.title}
        required
      />
      <SelectField
        id="categoryId"
        name="categoryId"
        label="Category"
        help="The heading the document sits under on the Downloads page."
        // The key makes the list pick up a value that was sent back.
        key={value("categoryId")}
        defaultValue={value("categoryId")}
        options={categories}
        error={errors.categoryId}
        required
      />
      <TextInput
        id="fileUrl"
        name="fileUrl"
        label="Link to the file"
        help="Upload the file to Cloudinary, copy its link and paste it here."
        defaultValue={value("fileUrl")}
        inputMode="url"
        error={errors.fileUrl}
        required
      />
      <div className="grid gap-6 sm:grid-cols-3">
        <TextInput
          id="fileType"
          name="fileType"
          label="Kind of file"
          help="Such as PDF or DOCX."
          defaultValue={value("fileType")}
          maxLength={10}
          error={errors.fileType}
        />
        <TextInput
          id="fileSizeKb"
          name="fileSizeKb"
          label="Size in KB"
          help="A whole number. Optional."
          defaultValue={value("fileSizeKb")}
          inputMode="numeric"
          error={errors.fileSizeKb}
        />
        <TextInput
          id="sortOrder"
          name="sortOrder"
          label="Position"
          help="Lowest first, within its category."
          defaultValue={value("sortOrder")}
          inputMode="numeric"
          error={errors.sortOrder}
        />
      </div>
      <CheckboxField
        id="isPublished"
        name="isPublished"
        label="Published"
        help="Ticked: visitors can see the document. Unticked: it is kept here and hidden from the site."
        defaultChecked={isPublished}
      />
      <SubmitButton>{isNew ? "Add document" : "Save"}</SubmitButton>
    </form>
  );
}
