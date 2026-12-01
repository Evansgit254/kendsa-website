import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/admin/session";
import { getContent } from "@/lib/data";

// Everything in this folder needs a signed-in officer. This check sends anyone
// else to the sign-in page. Each page and each Server Action checks again for
// itself, because a layout is not rendered again on every navigation.
export default async function DashboardLayout({
  children,
}: LayoutProps<"/admin">) {
  const admin = await requireAdmin();
  const { site } = await getContent();

  return (
    <AdminShell admin={admin} siteName={site.shortName}>
      {children}
    </AdminShell>
  );
}
