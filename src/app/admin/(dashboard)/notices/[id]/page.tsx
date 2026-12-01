import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/admin-shell";
import { DeleteForm } from "@/components/admin/delete-form";
import { DoneNotice } from "@/components/admin/fields";
import { NoticeForm } from "@/components/admin/notice-form";
import { Card } from "@/components/ui/card";
import { Prose } from "@/components/ui/prose";
import { deleteNoticeAction, saveNoticeAction } from "@/lib/admin/actions";
import { parseId } from "@/lib/admin/forms";
import { requireAdmin } from "@/lib/admin/session";
import { adminStore } from "@/lib/admin/store";
import { toNairobiInput } from "@/lib/format";

export const metadata: Metadata = { title: "Edit a notice" };

export default async function EditNoticePage({
  params,
  searchParams,
}: PageProps<"/admin/notices/[id]">) {
  await requireAdmin();
  const id = parseId((await params).id);
  const notice = id === null ? null : await adminStore().getNotice(id);
  if (!notice) notFound();
  const { done } = await searchParams;

  return (
    <>
      <p className="mb-3">
        <Link
          href="/admin/notices"
          className="font-semibold text-primary hover:underline"
        >
          ← All notices
        </Link>
      </p>
      <AdminHeading
        title="Edit a notice"
        intro={
          notice.status === "published"
            ? `On the website at /news/${notice.slug}`
            : notice.status === "scheduled"
              ? `Scheduled. It will be at /news/${notice.slug}`
              : `Hidden. When published it will be at /news/${notice.slug}`
        }
      />
      {done === "added" && <DoneNotice>The notice is added.</DoneNotice>}
      <div className="grid max-w-3xl gap-6">
        <Card tone="plain">
          <NoticeForm
            action={saveNoticeAction.bind(null, notice.id)}
            isNew={false}
            initial={{
              title: notice.title,
              category: notice.category,
              summary: notice.summary,
              body: notice.body,
              attachmentUrl: notice.attachmentUrl,
              attachmentLabel: notice.attachmentLabel,
              publishedAt: toNairobiInput(notice.publishedAt),
              isPublished: notice.isPublished,
            }}
          />
        </Card>
        <Card tone="plain">
          <h2 className="text-h3">How the text looks</h2>
          <p className="mt-1 mb-4 text-sm text-text-muted">
            As last saved. Save to see a change here.
          </p>
          <Prose markdown={notice.body} />
        </Card>
        <Card tone="plain">
          <h2 className="text-h3">Delete this notice</h2>
          {notice.isPublished ? (
            <p className="mt-2 text-text-muted">
              A published notice cannot be deleted. To remove it from the
              website, untick Published above and save. It can then be deleted
              here.
            </p>
          ) : (
            <>
              <p className="mt-2 mb-3 text-text-muted">
                This cannot be undone. Links to the notice that people have
                shared will stop working.
              </p>
              <DeleteForm
                action={deleteNoticeAction.bind(null, notice.id)}
                what="this notice"
              />
            </>
          )}
        </Card>
      </div>
    </>
  );
}
