import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { NO_INDEX } from "@/lib/seo";
import { Specimens } from "./specimens";

// For design review and for checking changes. It is not linked from the site
// and is never indexed (spec section 6.9).
export const metadata: Metadata = { title: "Style guide", robots: NO_INDEX };

export default function StyleguidePage() {
  return (
    <>
      <PageHeader
        title="Style guide"
        intro="The colours, type and components the site is built from, in both themes."
        crumbs={[{ label: "Style guide", href: "/styleguide" }]}
      />
      <Container className="grid gap-8 py-10 xl:grid-cols-2">
        <section
          data-theme="light"
          aria-labelledby="styleguide-light"
          className="rounded-2xl border border-border bg-bg p-5 text-text lg:p-8"
        >
          <h2 id="styleguide-light" className="mb-6 text-h2">
            Light theme
          </h2>
          <Specimens id="light" />
        </section>
        <section
          data-theme="dark"
          aria-labelledby="styleguide-dark"
          className="rounded-2xl border border-border bg-bg p-5 text-text lg:p-8"
        >
          <h2 id="styleguide-dark" className="mb-6 text-h2">
            Dark theme
          </h2>
          <Specimens id="dark" />
        </section>
      </Container>
    </>
  );
}
