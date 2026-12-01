import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/admin-shell";
import { DeleteForm } from "@/components/admin/delete-form";
import { DownloadForm } from "@/components/admin/download-form";
import { DoneNotice } from "@/components/admin/fields";
import { Card } from "@/components/ui/card";
import { deleteDownloadAction, saveDownloadAction } from "@/lib/admin/actions";
import { parseId } from "@/lib/admin/forms";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Edit a document" };

export default async function EditDownloadPage({
  params,
  searchParams,
}: PageProps<"/admin/downloads/[id]">) {
  await requireAdmin();
  const id = parseId((await params).id);
  const store = adminStore();
  const [file, categories] = await Promise.all([
    id === null ? null : store.getDownload(id),
    store.listCategories(),
  ]);
  if (!file) notFound();
  const { done } = await searchParams;

  return (
    <>
      <p className="mb-3">
        <Link
          href="/admin/downloads"
          className="font-semibold text-primary hover:underline"
        >
          ← All documents
        </Link>
      </p>
      <AdminHeading
        title="Edit a document"
        intro={
          file.isPublished
            ? "On the Downloads page."
            : "Hidden. It is not on the website."
        }
      />
      {done === "added" && <DoneNotice>The document is added.</DoneNotice>}
      <div className="grid max-w-3xl gap-6">
        <Card tone="plain">
          <DownloadForm
            action={saveDownloadAction.bind(null, file.id)}
            isNew={false}
            categories={categories.map((category) => ({
              value: String(category.id),
              label: category.name,
            }))}
            initial={{
              categoryId: String(file.categoryId),
              title: file.title,
              fileUrl: file.fileUrl,
              fileType: file.fileType,
              fileSizeKb:
                file.fileSizeKb === null ? "" : String(file.fileSizeKb),
              sortOrder: String(file.sortOrder),
              isPublished: file.isPublished,
            }}
          />
        </Card>
        <Card tone="plain">
          <h2 className="text-h3">Delete this document</h2>
          {file.isPublished ? (
            <p className="mt-2 text-text-muted">
              A published document cannot be deleted. To remove it from the
              website, untick Published above and save. It can then be deleted
              here.
            </p>
          ) : (
            <>
              <p className="mt-2 mb-3 text-text-muted">
                This cannot be undone. The file itself stays in Cloudinary.
              </p>
              <DeleteForm
                action={deleteDownloadAction.bind(null, file.id)}
                what="this document"
              />
            </>
          )}
        </Card>
      </div>
    </>
  );
}
