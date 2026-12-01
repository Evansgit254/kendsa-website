// Reads and checks what the admin dashboard's forms send (spec section 15).
// These run on the server, in the Server Actions. Nothing a browser sends is
// trusted until it has been through here.

import { isSafeHref } from "@/content/schema";
import type { DownloadInput, NoticeInput } from "@/lib/data/admin";
import { fromNairobiInput } from "@/lib/format";

export type FormErrors = Record<string, string>;

/** What a Server Action hands back to its form. */
export type FormState = {
  ok?: boolean;
  /** A line shown above the form. */
  message?: string;
  errors?: FormErrors;
  /** What was typed, so that a form with a mistake in it is not emptied. */
  values?: Record<string, string>;
};

export type Checked<T> =
  | { ok: true; input: T; values: Record<string, string> }
  | { ok: false; errors: FormErrors; values: Record<string, string> };

const NEEDED = "This is needed.";
const LINK_HELP =
  "Use a full address starting with https://, or a path on this site that starts with /.";

function field(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim() : "";
}

function tooLong(value: string, max: number): string | null {
  return value.length > max
    ? `This is ${value.length} characters long. The most is ${max}.`
    : null;
}

/** A whole number that is not negative, or null when the field is not one. */
function wholeNumber(value: string): number | null {
  return /^\d{1,9}$/.test(value) ? Number(value) : null;
}

/** A file or attachment address: on this site, or a full web address. */
function isFileLink(value: string): boolean {
  return isSafeHref(value) && /^(\/|https?:\/\/)/i.test(value);
}

export function checkNoticeForm(form: FormData): Checked<NoticeInput> {
  const values = {
    title: field(form, "title"),
    category: field(form, "category"),
    summary: field(form, "summary"),
    body: field(form, "body"),
    attachmentUrl: field(form, "attachmentUrl"),
    attachmentLabel: field(form, "attachmentLabel"),
    publishedAt: field(form, "publishedAt"),
    isPublished: form.get("isPublished") === "on" ? "on" : "",
  };
  const errors: FormErrors = {};
  const set = (name: string, problem: string | null) => {
    if (problem && !errors[name]) errors[name] = problem;
  };

  set("title", values.title ? tooLong(values.title, 200) : NEEDED);
  set("category", tooLong(values.category, 40));
  set("summary", tooLong(values.summary, 400));
  set("body", values.body ? tooLong(values.body, 50_000) : NEEDED);
  set("attachmentLabel", tooLong(values.attachmentLabel, 120));
  if (values.attachmentUrl && !isFileLink(values.attachmentUrl)) {
    set("attachmentUrl", LINK_HELP);
  }
  if (values.attachmentLabel && !values.attachmentUrl) {
    set("attachmentUrl", "Add the link to the file, or clear its description.");
  }

  const publishedAt = fromNairobiInput(values.publishedAt);
  if (!publishedAt) set("publishedAt", "Choose a date and a time.");

  if (Object.keys(errors).length > 0 || !publishedAt) {
    return { ok: false, errors, values };
  }
  return {
    ok: true,
    values,
    input: {
      title: values.title,
      category: values.category || "Notice",
      summary: values.summary,
      body: values.body,
      attachmentUrl: values.attachmentUrl,
      attachmentLabel: values.attachmentLabel,
      publishedAt,
      isPublished: values.isPublished === "on",
    },
  };
}

export function checkDownloadForm(form: FormData): Checked<DownloadInput> {
  const values = {
    categoryId: field(form, "categoryId"),
    title: field(form, "title"),
    fileUrl: field(form, "fileUrl"),
    fileType: field(form, "fileType").toUpperCase(),
    fileSizeKb: field(form, "fileSizeKb"),
    sortOrder: field(form, "sortOrder"),
    isPublished: form.get("isPublished") === "on" ? "on" : "",
  };
  const errors: FormErrors = {};

  const categoryId = wholeNumber(values.categoryId);
  if (categoryId === null) errors.categoryId = "Choose a category.";

  const titleProblem = values.title ? tooLong(values.title, 200) : NEEDED;
  if (titleProblem) errors.title = titleProblem;

  if (!values.fileUrl) errors.fileUrl = NEEDED;
  else if (!isFileLink(values.fileUrl)) errors.fileUrl = LINK_HELP;

  if (!/^[A-Z0-9]{0,10}$/.test(values.fileType)) {
    errors.fileType = "Use letters only, such as PDF or DOCX.";
  }

  const fileSizeKb = values.fileSizeKb ? wholeNumber(values.fileSizeKb) : null;
  if (values.fileSizeKb && fileSizeKb === null) {
    errors.fileSizeKb = "Use a whole number, such as 240.";
  }

  const sortOrder = values.sortOrder ? wholeNumber(values.sortOrder) : 0;
  if (sortOrder === null) errors.sortOrder = "Use a whole number, such as 10.";

  if (
    Object.keys(errors).length > 0 ||
    categoryId === null ||
    sortOrder === null
  ) {
    return { ok: false, errors, values };
  }
  return {
    ok: true,
    values,
    input: {
      categoryId,
      title: values.title,
      fileUrl: values.fileUrl,
      fileType: values.fileType,
      fileSizeKb,
      sortOrder,
      isPublished: values.isPublished === "on",
    },
  };
}

export function checkCategoryForm(
  form: FormData,
): Checked<{ name: string; sortOrder: number }> {
  const values = {
    name: field(form, "name"),
    sortOrder: field(form, "sortOrder"),
  };
  const errors: FormErrors = {};

  const nameProblem = values.name ? tooLong(values.name, 80) : NEEDED;
  if (nameProblem) errors.name = nameProblem;

  const sortOrder = values.sortOrder ? wholeNumber(values.sortOrder) : 0;
  if (sortOrder === null) errors.sortOrder = "Use a whole number, such as 10.";

  if (Object.keys(errors).length > 0 || sortOrder === null) {
    return { ok: false, errors, values };
  }
  return { ok: true, values, input: { name: values.name, sortOrder } };
}

/** An id from an address or a form: a whole number above zero, or null. */
export function parseId(value: unknown): number | null {
  const text = typeof value === "number" ? String(value) : value;
  if (typeof text !== "string" || !/^[1-9]\d{0,14}$/.test(text)) return null;
  return Number(text);
}
