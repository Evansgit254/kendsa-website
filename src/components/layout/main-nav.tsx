"use client";

import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AppLink } from "@/components/ui/app-link";
import type { NavItem } from "@/content/types";
import { cx } from "@/lib/cx";
import {
  isCurrentPage,
  isInSection,
  isMenu,
  menuHoldsCurrent,
} from "@/lib/nav";

const topItem =
  "text-nav inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 whitespace-nowrap hover:bg-surface hover:text-primary";
const activeItem = "bg-surface text-primary";

type Props = {
  items: NavItem[];
  label: string;
};

/**
 * The primary navigation from 1024px up (spec section 5.3). A submenu opens
 * from a button. It closes on Escape, on a click outside, when focus moves on,
 * and when another submenu opens.
 *
 * `pathname` is the address being shown, used to mark the current page. It is
 * null in the first HTML of a page, before the address is known: see MainNav.
 */
export function MainNavView({
  items,
  label,
  pathname: knownPathname,
}: Props & { pathname: string | null }) {
  const pathname = knownPathname ?? "";
  const baseId = useId();
  const navRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenIndex(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openIndex]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || openIndex === null) return;
    const button = navRef.current?.querySelector<HTMLButtonElement>(
      `[data-menu-button="${openIndex}"]`,
    );
    setOpenIndex(null);
    button?.focus();
  }

  return (
    <nav ref={navRef} aria-label={label} onKeyDown={onKeyDown}>
      <ul className="flex items-center gap-0.5">
        {items.map((item, index) => {
          if (!isMenu(item)) {
            return (
              <li key={item.label}>
                <AppLink
                  href={item.href}
                  aria-current={
                    isCurrentPage(item.href, pathname) ? "page" : undefined
                  }
                  className={cx(
                    topItem,
                    isInSection(item.href, pathname) && activeItem,
                  )}
                >
                  {item.label}
                </AppLink>
              </li>
            );
          }

          const isOpen = openIndex === index;
          const menuId = `${baseId}-menu-${index}`;

          return (
            <li
              key={item.label}
              className="relative"
              onBlur={(event) => {
                // Close when focus moves to something outside this submenu. A
                // click that moves no focus is left to the pointer handler.
                const next = event.relatedTarget;
                if (
                  next instanceof Node &&
                  !event.currentTarget.contains(next)
                ) {
                  setOpenIndex((current) =>
                    current === index ? null : current,
                  );
                }
              }}
            >
              <button
                type="button"
                data-menu-button={index}
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={cx(
                  topItem,
                  menuHoldsCurrent(item, pathname) && activeItem,
                )}
              >
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className={cx(
                    "size-4 shrink-0 transition-transform",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              <ul
                id={menuId}
                hidden={!isOpen}
                className="absolute top-full left-0 z-30 mt-3 w-72 rounded-2xl border border-border bg-bg p-2 shadow-float"
              >
                {item.children.map((child) => (
                  <li key={`${child.label}-${child.href}`}>
                    <AppLink
                      href={child.href}
                      aria-current={
                        isCurrentPage(child.href, pathname) ? "page" : undefined
                      }
                      onClick={() => setOpenIndex(null)}
                      className={cx(
                        "flex min-h-11 items-center rounded-xl px-3 py-2 font-medium hover:bg-surface hover:text-primary",
                        isCurrentPage(child.href, pathname) && "text-primary",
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
  );
}

/**
 * The navigation with the current page marked. Reading the address makes
 * Next.js deliver this part a moment after the rest of the page, so the header
 * shows MainNavView without a current page until this takes its place.
 */
export function MainNav(props: Props) {
  const pathname = usePathname();
  return <MainNavView {...props} pathname={pathname} />;
}
