import { ExternalLink, LogOut } from "lucide-react";
import type { ReactNode } from "react";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeSwitch } from "@/components/layout/theme-switch";
import { Container } from "@/components/ui/container";
import { ui } from "@/content/ui";
import { signOutAction } from "@/lib/admin/actions";
import type { AdminUser } from "@/lib/data/admin";
import { AdminNav } from "./admin-nav";

const barLink =
  "hover:bg-footer-text/10 inline-flex min-h-11 items-center gap-2 rounded-md px-2 font-medium";

/**
 * What surrounds every admin page (spec section 15.2): a bar with the
 * officer's name, a link to the public site and the sign-out button, then the
 * dashboard's sections.
 */
export function AdminShell({
  admin,
  siteName,
  children,
}: {
  admin: AdminUser;
  siteName: string;
  children: ReactNode;
}) {
  return (
    <>
      <SkipLink />
      <header>
        <div className="on-dark bg-footer-bg text-sm text-footer-text">
          <Container className="flex flex-wrap items-center justify-between gap-x-4">
            <p className="py-2 text-base font-bold">
              {siteName} <span className="font-normal">admin</span>
            </p>
            <div className="-mr-2 flex flex-wrap items-center">
              <p className="px-2">
                <span className="sr-only">Signed in as </span>
                {admin.name}
              </p>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className={barLink}
              >
                View site
                <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
                <span className="sr-only"> ({ui.opensInNewTab})</span>
              </a>
              <form action={signOutAction}>
                <button type="submit" className={barLink}>
                  <LogOut aria-hidden="true" className="size-4 shrink-0" />
                  Sign out
                </button>
              </form>
              <ThemeSwitch
                labels={{ toDark: ui.switchToDark, toLight: ui.switchToLight }}
              />
            </div>
          </Container>
        </div>
        <AdminNav />
      </header>
      <main id="main" tabIndex={-1} className="flex-1 bg-surface">
        <Container className="py-8 lg:py-12">{children}</Container>
      </main>
    </>
  );
}

/** The heading of an admin page, with an optional line under it and a button beside it. */
export function AdminHeading({
  title,
  intro,
  action,
}: {
  title: string;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-h2">{title}</h1>
        {intro && <p className="mt-2 max-w-2xl text-text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}
