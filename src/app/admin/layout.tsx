import type { Metadata } from "next";
import { NO_INDEX } from "@/lib/seo";

// The admin dashboard (spec section 15). No page under /admin is ever indexed.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: NO_INDEX,
};

// Every admin page reads the session, so it is worked out on each request and
// sent complete. Next.js is told that these pages are not expected to appear
// at once.
export const instant = false;

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <>{children}</>;
}
