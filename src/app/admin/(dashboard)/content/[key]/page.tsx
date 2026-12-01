import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/admin-shell";
import { ContentEditor } from "@/components/admin/content-editor";
import { defaultContent } from "@/content/defaults";
import { checkContent, contentSchema } from "@/content/schema";
import { contentKeys, type ContentKey } from "@/content/types";
import { saveContentAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Edit page content" };

export default async function EditContentPage({
  params,
}: PageProps<"/admin/content/[key]">) {
  await requireAdmin();
  const { key: given } = await params;
  if (!contentKeys.includes(given as ContentKey)) notFound();
  const key = given as ContentKey;
  const schema = contentSchema[key];

  // What was last saved here. A part that was never saved, or that no longer
  // fits its schema, starts from the built-in version.
  const stored = await adminStore().storedDocument(key);
  const fromStore = stored === undefined ? null : checkContent(key, stored);
  const isSaved = fromStore?.ok === true;
  const initial = isSaved
    ? fromStore.value
    : checkContent(key, defaultContent[key]).value;

  return (
    <>
      <p className="mb-3">
        <Link
          href="/admin/content"
          className="font-semibold text-primary hover:underline"
        >
          ← All page content
        </Link>
      </p>
      <AdminHeading title={schema.title} intro={schema.description} />
      {!isSaved && (
        <p className="mb-6 max-w-3xl rounded-md border-l-4 border-accent bg-bg p-3">
          This part has not been saved here yet. The form shows the draft
          wording the website was built with. Change what is wrong, then save.
        </p>
      )}
      <div className="max-w-3xl">
        <ContentEditor
          field={schema.field}
          initial={initial}
          action={saveContentAction.bind(null, key)}
        />
      </div>
    </>
  );
}
