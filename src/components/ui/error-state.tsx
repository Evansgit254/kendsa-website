"use client";

import { TriangleAlert } from "lucide-react";
import { useEffect } from "react";
import { ui } from "@/content/ui";
import { Button, buttonClasses } from "./button";
import { StateActions, StateCard } from "./state-card";

type Props = {
  /** What was thrown. It is logged in the browser and never shown. */
  error: unknown;
  /** Asks the server for the page again. */
  retry: () => void;
  /** Where the second button goes: a page that is known to work. */
  home?: { href: string; label: string };
};

/**
 * What a visitor or an officer sees when a page fails (spec section 6.8): a
 * short apology, a button that tries again and a way out. The cause is never
 * shown. Next.js logs it on the server.
 */
export function ErrorState({
  error,
  retry,
  home = { href: "/", label: ui.backToHome },
}: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StateCard
      icon={TriangleAlert}
      title={ui.errorTitle}
      titleAs="h1"
      text={ui.errorText}
    >
      <StateActions>
        <li>
          <Button onClick={() => retry()}>{ui.tryAgain}</Button>
        </li>
        <li>
          {/* A plain link, so that the browser loads a fresh page. */}
          <a href={home.href} className={buttonClasses("secondary")}>
            {home.label}
          </a>
        </li>
      </StateActions>
    </StateCard>
  );
}
