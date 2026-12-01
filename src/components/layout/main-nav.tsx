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
  "text-nav inline-flex min-h-11 items-center gap-1 rounded-md px-3 hover:text-primary";
const activeItem = "text-primary underline decoration-2 underline-offset-8";

type Props = {
  items: NavItem[];
  label: string;
};

/**
 * The primary navigation from 1024px up (spec section 5.3). A submenu opens
 * from a button. It closes on Escape, on a click outside, when focus moves on,
 * and when another submenu opens.
 */
export function MainNav({ items, label }: Props) {
  const pathname = usePathname();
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
      <ul className="-mx-3 flex items-center gap-1">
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
                className="absolute top-full left-0 z-30 w-72 rounded-lg border border-border bg-bg p-2 shadow-lg"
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
                        "flex min-h-11 items-center rounded-md px-3 py-2 font-medium hover:bg-surface hover:text-primary",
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
