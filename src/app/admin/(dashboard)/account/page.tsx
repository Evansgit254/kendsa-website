import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/admin-shell";
import { PasswordForm } from "@/components/admin/password-form";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Account" };

export default async function AdminAccountPage() {
  const admin = await requireAdmin();

  return (
    <>
      <AdminHeading
        title="Account"
        intro={`You are signed in as ${admin.name}, ${admin.email}.`}
      />
      <Card tone="plain" className="max-w-xl">
        <h2 className="mb-4 text-h3">Change your password</h2>
        <PasswordForm />
      </Card>
    </>
  );
}
