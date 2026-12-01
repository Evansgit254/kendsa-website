import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeading } from "@/components/admin/admin-shell";
import { StatusLabel } from "@/components/admin/status-label";
import { contentSchema } from "@/content/schema";
import { contentKeys } from "@/content/types";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Page content" };

export default async function AdminContentPage() {
  await requireAdmin();
  const saves = await adminStore().contentSaves();

  return (
    <>
      <AdminHeading
        title="Page content"
        intro="The wording, links and pictures of the pages. A part that has never been saved here shows the draft wording the website was built with."
      />
      <ul
        aria-label="Page content"
        className="max-w-3xl divide-y divide-border rounded-lg border border-border bg-bg"
      >
        {contentKeys.map((key) => {
          const save = saves[key];
          return (
            <li key={key} className="p-4">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                {save ? (
                  <span>
                    Saved {formatDateTime(save.updatedAt)}
                    {save.updatedBy ? ` by ${save.updatedBy}` : ""}
                  </span>
                ) : (
                  <StatusLabel>Built-in draft</StatusLabel>
                )}
              </p>
              <p className="mt-1 text-lg font-semibold">
                <Link
                  href={`/admin/content/${key}`}
                  className="underline-offset-4 hover:text-primary hover:underline"
                >
                  {contentSchema[key].title}
                </Link>
              </p>
              <p className="mt-1 text-text-muted">
                {contentSchema[key].description}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
