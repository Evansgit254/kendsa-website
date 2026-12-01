import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getContent } from "@/lib/data";
import { currentAdmin } from "@/lib/admin/session";
import { hasDatabase } from "@/lib/admin/store";
import logo from "../../../../public/brand/logo-192.png";

export const metadata: Metadata = { title: "Sign in" };

// The only admin page that can be seen without signing in.
export default async function LoginPage() {
  if (await currentAdmin()) redirect("/admin");
  const { site } = await getContent();

  return (
    <main
      id="main"
      className="flex flex-1 items-center justify-center bg-surface px-4 py-12"
    >
      <div className="w-full max-w-sm rounded-lg border border-border bg-bg p-6 sm:p-8">
        <Image src={logo} alt="" width={64} height={64} className="size-16" />
        <h1 className="mt-4 text-h3">{site.shortName} admin</h1>
        <p className="mt-1 mb-6 text-text-muted">
          Sign in to update the website.
        </p>
        {hasDatabase() ? (
          <LoginForm />
        ) : (
          <p role="status" className="border-l-4 border-accent bg-surface p-3">
            No database is connected, so nobody can sign in. Start the site with{" "}
            <code>npm run dev</code>, or add the database.
          </p>
        )}
        <p className="mt-6 text-sm">
          <Link href="/" className="font-semibold text-primary hover:underline">
            Back to the website
          </Link>
        </p>
      </div>
    </main>
  );
}
