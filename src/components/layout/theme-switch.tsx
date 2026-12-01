"use client";

import { Moon, Sun } from "lucide-react";

type Props = {
  labels: { toDark: string; toLight: string };
};

/**
 * The dark mode switch. Its icon and label name the mode it will change to.
 * Both versions are in the page and the stylesheet shows the right one, so the
 * switch is correct from the first paint and needs no state of its own.
 */
export function ThemeSwitch({ labels }: Props) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked. The choice still holds until the page is reloaded.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 font-medium hover:bg-footer-text/10"
    >
      <Moon aria-hidden="true" className="size-5 shrink-0 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-5 shrink-0 dark:block" />
      <span className="sr-only sm:not-sr-only dark:hidden">
        {labels.toDark}
      </span>
      <span className="sr-only hidden sm:not-sr-only dark:inline">
        {labels.toLight}
      </span>
    </button>
  );
}
