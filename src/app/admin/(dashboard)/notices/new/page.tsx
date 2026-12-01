import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/admin-shell";
import { NoticeForm } from "@/components/admin/notice-form";
import { Card } from "@/components/ui/card";
import { saveNoticeAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/session";
import { toNairobiInput } from "@/lib/format";

export const metadata: Metadata = { title: "Add a notice" };

export default async function NewNoticePage() {
  await requireAdmin();

  return (
    <>
      <AdminHeading
        title="Add a notice"
        intro="Leave Published unticked to save it without showing it. Its address on the website is made from the title."
      />
      <Card tone="plain" className="max-w-3xl">
        <NoticeForm
          action={saveNoticeAction.bind(null, null)}
          isNew
          initial={{
            title: "",
            category: "Notice",
            summary: "",
            body: "",
            attachmentUrl: "",
            attachmentLabel: "",
            publishedAt: toNairobiInput(new Date()),
            isPublished: false,
          }}
        />
      </Card>
    </>
  );
}
