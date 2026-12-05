import { MapPinOff } from "lucide-react";
import type { Metadata } from "next";
import { SearchForm } from "@/components/layout/search-form";
import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { StateActions, StateCard } from "@/components/ui/state-card";
import { ui } from "@/content/ui";
import { getContent } from "@/lib/data";

export const metadata: Metadata = { title: ui.notFoundTitle };

// Shown for any address with nothing behind it (spec section 6.8): a short
// message, the search form, and links to three pages, in one centred card as
// Stitch drew it. It takes the place of the public pages' own layout, so it
// brings the header and footer itself.
export default async function NotFound() {
  const { pages } = await getContent();

  return (
    <SiteShell>
      <div className="flex flex-1 items-center bg-surface">
        <Container className="py-12 lg:py-20">
          <StateCard
            icon={MapPinOff}
            title={ui.notFoundTitle}
            titleAs="h1"
            text={ui.notFoundText}
          >
            <p className="text-sm text-text-muted">{ui.notFoundSearch}</p>
            <SearchForm
              id="not-found-search"
              className="mx-auto mt-3 max-w-md"
            />
            <div className="mt-8">
              <StateActions>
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
              </StateActions>
            </div>
          </StateCard>
        </Container>
      </div>
    </SiteShell>
  );
}
