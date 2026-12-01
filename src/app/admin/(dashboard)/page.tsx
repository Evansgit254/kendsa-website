import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/admin-shell";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { contentSchema } from "@/content/schema";
import { contentKeys } from "@/content/types";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";

export const metadata: Metadata = { title: "Overview" };

function Count({ value, label }: { value: number; label: string }) {
  return (
    <p>
      <span className="text-3xl font-bold tabular-nums">{value}</span>{" "}
      <span className="text-text-muted">{label}</span>
    </p>
  );
}

export default async function AdminOverviewPage() {
  const admin = await requireAdmin();
  const store = adminStore();
  const [counts, saves] = await Promise.all([
    store.counts(),
    store.contentSaves(),
  ]);
  const drafts = contentKeys.filter((key) => !saves[key]);

  return (
    <>
      <AdminHeading
        title={`Welcome, ${admin.name}`}
        intro="What you change here shows on the website at once."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Card tone="plain">
          <h2 className="text-h3">Notices</h2>
          <div className="mt-3 space-y-1">
            <Count value={counts.noticesPublished} label="on the website" />
            <Count value={counts.noticesHidden} label="hidden or scheduled" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href="/admin/notices/new">Add a notice</ButtonLink>
            <ButtonLink href="/admin/notices" variant="secondary">
              All notices
            </ButtonLink>
          </div>
        </Card>
        <Card tone="plain">
          <h2 className="text-h3">Downloads</h2>
          <div className="mt-3 space-y-1">
            <Count value={counts.downloadsPublished} label="on the website" />
            <Count value={counts.downloadsHidden} label="hidden" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href="/admin/downloads/new">Add a document</ButtonLink>
            <ButtonLink href="/admin/downloads" variant="secondary">
              All documents
            </ButtonLink>
          </div>
        </Card>
        <Card tone="plain">
          <h2 className="text-h3">Page content</h2>
          <p className="mt-3 text-text-muted">
            {drafts.length === 0
              ? "Every part of the page content has been saved here."
              : `${drafts.length} of ${contentKeys.length} parts still show the built-in draft wording:`}
          </p>
          {drafts.length > 0 && (
            <ul className="mt-2 list-disc pl-5">
              {drafts.map((key) => (
                <li key={key}>{contentSchema[key].title}</li>
              ))}
            </ul>
          )}
          <div className="mt-5">
            <ButtonLink href="/admin/content">Edit page content</ButtonLink>
          </div>
        </Card>
      </div>
    </>
  );
}
