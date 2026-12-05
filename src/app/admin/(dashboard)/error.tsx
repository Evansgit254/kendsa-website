"use client";

import { ErrorState } from "@/components/ui/error-state";

type Props = {
  error: unknown;
  retry: () => void;
};

// Shown when a dashboard page fails, for example when the database cannot be
// reached (spec section 12.5). The dashboard's bar and menu stay in place.
export default function AdminPageError({ error, retry }: Props) {
  return (
    <ErrorState
      error={error}
      retry={retry}
      home={{ href: "/admin", label: "Back to the overview" }}
    />
  );
}
