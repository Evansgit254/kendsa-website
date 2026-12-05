"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useId, useRef, useState, type ReactNode } from "react";
import { AppLink } from "@/components/ui/app-link";
import type { Link, NavItem } from "@/content/types";
import { cx } from "@/lib/cx";
import { isCurrentPage, isMenu } from "@/lib/nav";

const row =
  "flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left";

type Props = {
  items: NavItem[];
  quickLinks: Link[];
  labels: { menu: string; mainNav: string; quickLinks: string };
  /** The search form, which goes at the top of the panel. */
  children: ReactNode;
};

/**
 * The navigation below 1024px (spec section 5.3): a menu button and a panel
 * with the search form, the navigation with its submenus as accordions, and
 * the quick links. The panel hangs under the header's bar, which is its
 * positioned parent. It closes on Escape and after a link is followed.
 */
export function MobileMenuView({
  items,
  quickLinks,
  labels,
  children,
  pathname: knownPathname,
}: Props & { pathname: string | null }) {
  // Null in the first HTML of a page, before the address is known.
  const pathname = knownPathname ?? "";
  const baseId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<number | null>(null);

  const panelId = `${baseId}-panel`;

  return (
    <div
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 font-semibold text-on-primary hover:bg-primary/90"
      >
        {open ? (
          <X aria-hidden="true" className="size-5 shrink-0" />
        ) : (
          <Menu aria-hidden="true" className="size-5 shrink-0" />
        )}
        {labels.menu}
      </button>

      <div
        id={panelId}
        hidden={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="absolute inset-x-0 top-full z-40 mt-2 max-h-[calc(100dvh-var(--header-height)-3.5rem)] overflow-y-auto rounded-3xl border border-border bg-bg shadow-float"
      >
        <div className="flex flex-col gap-5 p-5">
          {children}

          <nav aria-label={labels.mainNav}>
            <ul className="divide-y divide-border">
              {items.map((item, index) => {
                if (!isMenu(item)) {
                  return (
                    <li key={item.label}>
                      <AppLink
                        href={item.href}
                        aria-current={
                          isCurrentPage(item.href, pathname)
                            ? "page"
                            : undefined
                        }
                        className={cx(
                          row,
                          "text-nav",
                          isCurrentPage(item.href, pathname) && "text-primary",
                        )}
                      >
                        {item.label}
                      </AppLink>
                    </li>
                  );
                }

                const isOpen = openSection === index;
                const sectionId = `${baseId}-section-${index}`;

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={sectionId}
                      onClick={() => setOpenSection(isOpen ? null : index)}
                      className={cx(row, "text-nav")}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cx(
                          "size-5 shrink-0 transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                    <ul id={sectionId} hidden={!isOpen} className="pb-2 pl-4">
                      {item.children.map((child) => (
                        <li key={`${child.label}-${child.href}`}>
                          <AppLink
                            href={child.href}
                            aria-current={
                              isCurrentPage(child.href, pathname)
                                ? "page"
                                : undefined
                            }
                            className={cx(
                              row,
                              "font-medium",
                              isCurrentPage(child.href, pathname) &&
                                "text-primary",
                            )}
                          >
                            {child.label}
                          </AppLink>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          {quickLinks.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-text-muted">
                {labels.quickLinks}
              </p>
              <ul className="mt-1 grid grid-cols-2 gap-x-4">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <AppLink
                      href={link.href}
                      className={cx(row, "font-semibold text-primary")}
                    >
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * The menu with the current page marked. Like MainNav, it takes the place of
 * the plain view once the address is known.
 */
export function MobileMenu(props: Props) {
  const pathname = usePathname();
  return <MobileMenuView {...props} pathname={pathname} />;
}
