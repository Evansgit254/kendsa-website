"use server";

// The admin dashboard's Server Actions (spec section 15). Each one is reached
// directly from a browser, so each one checks the session itself before it
// does anything, checks everything it is sent, and then tells the public site
// which data is out of date.

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkContent } from "@/content/schema";
import { contentKeys, type ContentKey } from "@/content/types";
import { CONTENT_TAG, DOWNLOADS_TAG, NOTICES_TAG } from "@/lib/data/tags";
import { errorCode, UNIQUE_VIOLATION } from "@/lib/db";
import {
  checkCategoryForm,
  checkDownloadForm,
  checkNoticeForm,
  parseId,
  type FormState,
} from "./forms";
import { hashPassword, passwordProblem, verifyPassword } from "./password";
import {
  currentSessionHash,
  LOGIN_PATH,
  requireAdmin,
  signIn,
  signOut,
} from "./session";
import { adminStore } from "./store";

const FIX = "Some fields need attention. They are marked below.";
const GONE = "This no longer exists. It may have been deleted.";

// --- Signing in and out ----------------------------------------------------

export async function signInAction(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const identifier = String(form.get("identifier") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const values = { identifier };

  if (!identifier || !password) {
    return {
      message: "Type your email address or username, and your password.",
      values,
    };
  }

  const result = await signIn(identifier, password);
  if (result === "ok") redirect("/admin");

  const messages = {
    wrong: "That name and password do not match an account.",
    locked:
      "There have been too many failed attempts. Wait 15 minutes and try again.",
    "no-database":
      "No database is connected, so nobody can sign in. Start the site with `npm run dev`, or add the database.",
  };
  return { message: messages[result], values };
}

export async function signOutAction() {
  await signOut();
  redirect(LOGIN_PATH);
}

export async function changePasswordAction(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const admin = await requireAdmin();
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  const again = String(form.get("again") ?? "");
  const errors: Record<string, string> = {};

  const store = adminStore();
  const stored = await store.passwordHashOf(admin.id);
  if (!stored || !(await verifyPassword(current, stored))) {
    errors.current = "This is not your current password.";
  }
  const problem = passwordProblem(next);
  if (problem) errors.next = problem;
  else if (next === current) errors.next = "Choose a different password.";
  if (next !== again) errors.again = "The two new passwords are not the same.";

  if (Object.keys(errors).length > 0) return { message: FIX, errors };

  await store.setPassword(admin.id, await hashPassword(next));
  // Every other browser this officer is signed in on is signed out.
  await store.deleteSessionsForUser(admin.id, await currentSessionHash());
  return {
    ok: true,
    message:
      "Your password is changed. You have been signed out everywhere else.",
  };
}

// --- Notices ---------------------------------------------------------------

export async function saveNoticeAction(
  id: number | null,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();
  const checked = checkNoticeForm(form);
  if (!checked.ok) {
    return { message: FIX, errors: checked.errors, values: checked.values };
  }

  const store = adminStore();
  if (id === null) {
    const created = await store.createNotice(checked.input);
    updateTag(NOTICES_TAG);
    redirect(`/admin/notices/${created.id}?done=added`);
  }

  const noticeId = parseId(id);
  if (
    noticeId === null ||
    !(await store.updateNotice(noticeId, checked.input))
  ) {
    return { message: GONE, values: checked.values };
  }
  updateTag(NOTICES_TAG);
  return { ok: true, message: "Saved.", values: checked.values };
}

export async function deleteNoticeAction(
  id: number,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();
  if (form.get("confirm") !== "on") {
    return { message: "Tick the box to confirm, then delete." };
  }
  const noticeId = parseId(id);
  if (noticeId === null || !(await adminStore().deleteNotice(noticeId))) {
    return {
      message:
        "This notice is published, so it was not deleted. Take it down first: untick Published and save.",
    };
  }
  updateTag(NOTICES_TAG);
  redirect("/admin/notices?done=deleted");
}

// --- Downloads -------------------------------------------------------------

export async function saveDownloadAction(
  id: number | null,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();
  const checked = checkDownloadForm(form);
  if (!checked.ok) {
    return { message: FIX, errors: checked.errors, values: checked.values };
  }

  const store = adminStore();
  const categories = await store.listCategories();
  if (
    !categories.some((category) => category.id === checked.input.categoryId)
  ) {
    return {
      message: FIX,
      errors: { categoryId: "Choose a category from the list." },
      values: checked.values,
    };
  }

  if (id === null) {
    const created = await store.createDownload(checked.input);
    updateTag(DOWNLOADS_TAG);
    redirect(`/admin/downloads/${created.id}?done=added`);
  }

  const downloadId = parseId(id);
  if (
    downloadId === null ||
    !(await store.updateDownload(downloadId, checked.input))
  ) {
    return { message: GONE, values: checked.values };
  }
  updateTag(DOWNLOADS_TAG);
  return { ok: true, message: "Saved.", values: checked.values };
}

export async function deleteDownloadAction(
  id: number,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();
  if (form.get("confirm") !== "on") {
    return { message: "Tick the box to confirm, then delete." };
  }
  const downloadId = parseId(id);
  if (downloadId === null || !(await adminStore().deleteDownload(downloadId))) {
    return {
      message:
        "This document is published, so it was not deleted. Take it down first: untick Published and save.",
    };
  }
  updateTag(DOWNLOADS_TAG);
  redirect("/admin/downloads?done=deleted");
}

export async function saveCategoryAction(
  id: number | null,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();
  const checked = checkCategoryForm(form);
  if (!checked.ok) {
    return { message: FIX, errors: checked.errors, values: checked.values };
  }

  const store = adminStore();
  const { name, sortOrder } = checked.input;
  try {
    if (id === null) {
      await store.createCategory(name, sortOrder);
    } else {
      const categoryId = parseId(id);
      if (categoryId === null) return { message: GONE };
      await store.updateCategory(categoryId, name, sortOrder);
    }
  } catch (error) {
    if (errorCode(error) !== UNIQUE_VIOLATION) throw error;
    return {
      message: FIX,
      errors: { name: "Another category already has this name." },
      values: checked.values,
    };
  }
  updateTag(DOWNLOADS_TAG);
  return {
    ok: true,
    message: id === null ? "Category added." : "Saved.",
    // A new category leaves its form empty for the next one.
    values: id === null ? undefined : checked.values,
  };
}

export async function deleteCategoryAction(id: number): Promise<FormState> {
  await requireAdmin();
  const categoryId = parseId(id);
  if (categoryId === null || !(await adminStore().deleteCategory(categoryId))) {
    return {
      message:
        "This category still holds documents, so it was not deleted. Move or delete them first.",
    };
  }
  updateTag(DOWNLOADS_TAG);
  return { ok: true, message: "Category deleted." };
}

// --- Page content ----------------------------------------------------------

export type ContentFormState = FormState & {
  /** The document as it was saved, tidied, to put back into the form. */
  saved?: unknown;
};

export async function saveContentAction(
  key: ContentKey,
  _previous: ContentFormState,
  form: FormData,
): Promise<ContentFormState> {
  const admin = await requireAdmin();
  if (!contentKeys.includes(key)) return { message: GONE };

  let data: unknown;
  try {
    data = JSON.parse(String(form.get("data") ?? ""));
  } catch {
    return {
      message: "The form could not be read. Reload the page and try again.",
    };
  }

  const result = checkContent(key, data);
  if (!result.ok) {
    const count = Object.keys(result.errors).length;
    return {
      message:
        count === 1
          ? "One field needs attention. It is marked below."
          : `${count} fields need attention. They are marked below.`,
      errors: result.errors,
    };
  }

  await adminStore().saveContent(key, result.value, admin.id);
  updateTag(CONTENT_TAG);
  return {
    ok: true,
    message: "Saved. The site now shows this.",
    saved: result.value,
  };
}
