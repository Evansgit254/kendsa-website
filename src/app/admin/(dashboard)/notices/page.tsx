import { Megaphone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeading } from "@/components/admin/admin-shell";
import { DoneNotice } from "@/components/admin/fields";
import { StatusLabel } from "@/components/admin/status-label";
import { ButtonLink } from "@/components/ui/button";
import { StateCard } from "@/components/ui/state-card";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";
import type { NoticeStatus } from "@/lib/data/admin";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Notices" };

const statusLabels: Record<NoticeStatus, string> = {
  published: "On the website",
  scheduled: "Scheduled",
  draft: "Hidden",
};

export default async function AdminNoticesPage({
  searchParams,
}: PageProps<"/admin/notices">) {
  await requireAdmin();
  const [notices, { done }] = await Promise.all([
    adminStore().listNotices(),
    searchParams,
  ]);

  return (
    <>
      <AdminHeading
        title="Notices"
        intro="Every notice, newest first. A hidden notice is kept here and not shown on the website."
        action={<ButtonLink href="/admin/notices/new">Add a notice</ButtonLink>}
      />
      {done === "deleted" && <DoneNotice>The notice is deleted.</DoneNotice>}
      {notices.length === 0 ? (
        <StateCard
          icon={Megaphone}
          title="There are no notices yet."
          text="Add the first one with the button above. It shows on the website as soon as it is published."
        />
      ) : (
        <ul
          aria-label="Notices"
          className="divide-y divide-border rounded-lg border border-border bg-bg"
        >
          {notices.map((notice) => (
            <li key={notice.id} className="p-4">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
                <time dateTime={notice.publishedAt}>
                  {formatDateTime(notice.publishedAt)}
                </time>
                <StatusLabel>{statusLabels[notice.status]}</StatusLabel>
                <span>{notice.category}</span>
              </p>
              <p className="mt-1 text-lg font-semibold">
                <Link
                  href={`/admin/notices/${notice.id}`}
                  className="underline-offset-4 hover:text-primary hover:underline"
                >
                  {notice.title}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
