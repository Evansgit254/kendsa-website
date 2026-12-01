import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminHeading } from "@/components/admin/admin-shell";
import { DownloadForm } from "@/components/admin/download-form";
import { Card } from "@/components/ui/card";
import { saveDownloadAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Add a document" };

export default async function NewDownloadPage() {
  await requireAdmin();
  const categories = await adminStore().listCategories();
  // A document needs a category to go under.
  if (categories.length === 0) redirect("/admin/downloads");

  return (
    <>
      <AdminHeading
        title="Add a document"
        intro="Upload the file to Cloudinary first, then paste its link here."
      />
      <Card tone="plain" className="max-w-3xl">
        <DownloadForm
          action={saveDownloadAction.bind(null, null)}
          isNew
          categories={categories.map((category) => ({
            value: String(category.id),
            label: category.name,
          }))}
          initial={{
            categoryId: String(categories[0].id),
            title: "",
            fileUrl: "",
            fileType: "PDF",
            fileSizeKb: "",
            sortOrder: "10",
            isPublished: false,
          }}
        />
      </Card>
    </>
  );
}
