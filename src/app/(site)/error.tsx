"use client";

import { Container } from "@/components/ui/container";
import { ErrorState } from "@/components/ui/error-state";

type Props = {
  error: unknown;
  retry: () => void;
};

// Shown when a public page fails (spec section 6.8), inside the site's header
// and footer.
export default function ErrorPage({ error, retry }: Props) {
  return (
    <div className="flex flex-1 items-center bg-surface">
      <Container className="py-12 lg:py-20">
        <ErrorState error={error} retry={retry} />
      </Container>
    </div>
  );
}
