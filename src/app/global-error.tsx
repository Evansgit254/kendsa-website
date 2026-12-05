"use client";

import { ErrorState } from "@/components/ui/error-state";
import { ui } from "@/content/ui";
import "./globals.css";

type Props = {
  error: unknown;
  retry: () => void;
};

// The last resort: shown when the document itself cannot be drawn, so it
// brings its own <html> and <body> and the site's styles. It follows the
// device's light or dark setting.
export default function GlobalError({ error, retry }: Props) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col antialiased">
        <title>{ui.errorTitle}</title>
        <main className="flex flex-1 items-center justify-center bg-surface px-4 py-12">
          <ErrorState error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
