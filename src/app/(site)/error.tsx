"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ui } from "@/content/ui";

type Props = {
  error: unknown;
  retry: () => void;
};

// Shown when a page fails (spec section 6.8): a short apology and a retry
// button. The cause is never shown to visitors. Next.js logs it on the server.
export default function ErrorPage({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-12 lg:py-20">
      <h1 className="text-h1">{ui.errorTitle}</h1>
      <p className="mt-4 max-w-2xl text-lg text-text-muted">{ui.errorText}</p>
      <Button onClick={() => retry()} className="mt-8">
        {ui.tryAgain}
      </Button>
    </Container>
  );
}
