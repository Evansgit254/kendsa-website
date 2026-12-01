"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/admin/forms";
import { CheckboxField, FormMessage, TextArea, TextInput } from "./fields";
import { SubmitButton } from "./submit-button";

export type NoticeFormValues = {
  title: string;
  category: string;
  summary: string;
  body: string;
  attachmentUrl: string;
  attachmentLabel: string;
  /** "2026-12-01T09:00", in Nairobi time. */
  publishedAt: string;
  isPublished: boolean;
};

/** The form for a new notice or an existing one (spec section 15.1). */
export function NoticeForm({
  action,
  initial,
  isNew,
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  initial: NoticeFormValues;
  isNew: boolean;
}) {
  const [state, formAction] = useActionState(action, {});
  const errors = state.errors ?? {};
  const typed = state.values;
  const value = (name: Exclude<keyof NoticeFormValues, "isPublished">) =>
    typed?.[name] ?? initial[name];
  const isPublished = typed ? typed.isPublished === "on" : initial.isPublished;

  return (
    <form action={formAction} className="space-y-6">
      <FormMessage state={state} />
      <TextInput
        id="title"
        name="title"
        label="Title"
        defaultValue={value("title")}
        maxLength={200}
        error={errors.title}
        required
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput
          id="category"
          name="category"
          label="Category"
          help="One word, such as Notice, Event or Conference."
          defaultValue={value("category")}
          maxLength={40}
          error={errors.category}
        />
        <TextInput
          id="publishedAt"
          name="publishedAt"
          type="datetime-local"
          label="Date and time"
          help="Kenyan time. A notice dated in the future shows by itself when that time comes."
          defaultValue={value("publishedAt")}
          error={errors.publishedAt}
          required
        />
      </div>
      <TextArea
        id="summary"
        name="summary"
        label="Summary"
        help="One or two sentences. It shows in the list of notices and in search results. Leave it empty to use the start of the text."
        rows={2}
        defaultValue={value("summary")}
        maxLength={400}
        error={errors.summary}
      />
      <TextArea
        id="body"
        name="body"
        label="Text"
        help="Leave an empty line between paragraphs. Start a line with ## for a heading, or with a hyphen for a list. Write a link as [words](address), and bold as **words**."
        rows={16}
        defaultValue={value("body")}
        error={errors.body}
        required
      />
      <fieldset className="rounded-lg border border-border p-4">
        <legend className="px-1 font-semibold">
          Poster or file (optional)
        </legend>
        <div className="space-y-6">
          <TextInput
            id="attachmentUrl"
            name="attachmentUrl"
            label="Link to the file"
            help="Upload the file to Cloudinary, copy its link and paste it here. A picture is shown under the text as well as offered as a download."
            defaultValue={value("attachmentUrl")}
            inputMode="url"
            error={errors.attachmentUrl}
          />
          <TextInput
            id="attachmentLabel"
            name="attachmentLabel"
            label="What the file is"
            help="Such as: Call for abstracts poster. Visitors see it on the download button, and screen readers read it in place of a picture."
            defaultValue={value("attachmentLabel")}
            maxLength={120}
            error={errors.attachmentLabel}
          />
        </div>
      </fieldset>
      <CheckboxField
        id="isPublished"
        name="isPublished"
        label="Published"
        help="Ticked: visitors can see the notice. Unticked: it is kept here and hidden from the site."
        defaultChecked={isPublished}
      />
      <SubmitButton>{isNew ? "Add notice" : "Save"}</SubmitButton>
    </form>
  );
}
