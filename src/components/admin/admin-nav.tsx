"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/notices", label: "Notices" },
  { href: "/admin/downloads", label: "Downloads" },
  { href: "/admin/content", label: "Page content" },
  { href: "/admin/account", label: "Account" },
];

/** The dashboard's sections. The one being shown is marked. */
export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin sections" className="border-b border-border bg-bg">
      <ul className="mx-auto flex w-full max-w-site gap-x-1 overflow-x-auto px-2 whitespace-nowrap md:px-4 lg:px-6">
        {links.map((link) => {
          const current =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={cx(
                  "inline-flex min-h-11 items-center px-3 text-nav hover:text-primary",
                  current &&
                    "text-primary underline decoration-2 underline-offset-8",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
