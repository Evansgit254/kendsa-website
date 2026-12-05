"use client";

import { ErrorState } from "@/components/ui/error-state";

type Props = {
  error: unknown;
  retry: () => void;
};

// Shown when the dashboard cannot be drawn at all: the sign-in page fails, or
// the check of who is signed in does. It stands alone, without the dashboard's
// bar and menu, which need that check.
export default function AdminError({ error, retry }: Props) {
  return (
    <main
      id="main"
      className="flex flex-1 items-center justify-center bg-surface px-4 py-12"
    >
      <ErrorState
        error={error}
        retry={retry}
        home={{ href: "/", label: "Back to the website" }}
      />
    </main>
  );
}
