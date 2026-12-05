import { FileText, FolderPlus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeading } from "@/components/admin/admin-shell";
import { CategoryForm } from "@/components/admin/category-form";
import { DoneNotice } from "@/components/admin/fields";
import { StatusLabel } from "@/components/admin/status-label";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StateCard } from "@/components/ui/state-card";
import { deleteCategoryAction, saveCategoryAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";
import { fileDetails } from "@/lib/format";

export const metadata: Metadata = { title: "Downloads" };

export default async function AdminDownloadsPage({
  searchParams,
}: PageProps<"/admin/downloads">) {
  await requireAdmin();
  const store = adminStore();
  const [categories, downloads, { done }] = await Promise.all([
    store.listCategories(),
    store.listDownloads(),
    searchParams,
  ]);

  return (
    <>
      <AdminHeading
        title="Downloads"
        intro="The documents on the Downloads page, under their categories. A category with no published document is not shown on the website."
        action={
          categories.length > 0 && (
            <ButtonLink href="/admin/downloads/new">Add a document</ButtonLink>
          )
        }
      />
      {done === "deleted" && <DoneNotice>The document is deleted.</DoneNotice>}

      <section aria-labelledby="documents-title">
        <h2 id="documents-title" className="text-h3">
          Documents
        </h2>
        {categories.length === 0 ? (
          <StateCard
            icon={FolderPlus}
            title="Add a category first"
            titleAs="h3"
            text="Every document belongs to a category. Add one below, then add documents to it."
            className="mt-3"
          />
        ) : downloads.length === 0 ? (
          <StateCard
            icon={FileText}
            title="There are no documents yet."
            titleAs="h3"
            text="Add the first one with the button above. It shows on the Downloads page as soon as it is published."
            className="mt-3"
          />
        ) : (
          <ul
            aria-label="Documents"
            className="mt-3 divide-y divide-border rounded-lg border border-border bg-bg"
          >
            {downloads.map((file) => {
              const details = fileDetails(file.fileType, file.fileSizeKb);
              return (
                <li key={file.id} className="p-4">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                    <span>{file.categoryName}</span>
                    <StatusLabel>
                      {file.isPublished ? "On the website" : "Hidden"}
                    </StatusLabel>
                    {details && <span>{details}</span>}
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    <Link
                      href={`/admin/downloads/${file.id}`}
                      className="underline-offset-4 hover:text-primary hover:underline"
                    >
                      {file.title}
                    </Link>
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="categories-title" className="mt-12">
        <h2 id="categories-title" className="text-h3">
          Categories
        </h2>
        <p className="mt-1 max-w-2xl text-text-muted">
          The headings on the Downloads page, lowest position first. Use
          positions such as 10, 20 and 30, so that a new one can go in between.
        </p>
        <div className="mt-4 grid max-w-3xl gap-4">
          {categories.map((category) => (
            <Card key={category.id} tone="plain">
              <CategoryForm
                id={`category-${category.id}`}
                save={saveCategoryAction.bind(null, category.id)}
                remove={deleteCategoryAction.bind(null, category.id)}
                initial={{
                  name: category.name,
                  sortOrder: String(category.sortOrder),
                }}
                documents={category.documents}
              />
            </Card>
          ))}
          <Card tone="plain">
            <CategoryForm
              id="category-new"
              save={saveCategoryAction.bind(null, null)}
              initial={{
                name: "",
                sortOrder: String((categories.at(-1)?.sortOrder ?? 0) + 10),
              }}
            />
          </Card>
        </div>
      </section>
    </>
  );
}
