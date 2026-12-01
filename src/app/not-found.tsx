import type { Metadata } from "next";
import { SearchForm } from "@/components/layout/search-form";
import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ui } from "@/content/ui";
import { getContent } from "@/lib/data";

export const metadata: Metadata = { title: ui.notFoundTitle };

// Shown for any address with nothing behind it (spec section 6.8): a short
// message, the search form, and links to three pages. It takes the place of
// the public pages' own layout, so it brings the header and footer itself.
export default async function NotFound() {
  const { pages } = await getContent();

  return (
    <SiteShell>
      <Container className="py-12 lg:py-20">
        <h1 className="text-h1">{ui.notFoundTitle}</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-muted">
          {ui.notFoundText}
        </p>
        <p className="mt-8 font-semibold">{ui.notFoundSearch}</p>
        <SearchForm id="not-found-search" className="mt-3 max-w-xl" />
        <ul className="mt-6 flex flex-wrap gap-3">
          <li>
            <ButtonLink href="/">{ui.home}</ButtonLink>
          </li>
          <li>
            <ButtonLink href="/news" variant="secondary">
              {pages.news.title}
            </ButtonLink>
          </li>
          <li>
            <ButtonLink href="/contact" variant="secondary">
              {pages.contact.title}
            </ButtonLink>
          </li>
        </ul>
      </Container>
    </SiteShell>
  );
}
