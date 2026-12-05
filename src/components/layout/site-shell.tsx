import type { ReactNode } from "react";
import { buildNavigation } from "@/content/navigation";
import { getContent } from "@/lib/data";
import { Footer } from "./footer";
import { Header } from "./header";
import { QuickLinks } from "./quick-links";
import { SkipLink } from "./skip-link";
import { TopBar } from "./top-bar";

/**
 * What surrounds every public page (spec section 5.1): the skip link, the top
 * bar, the header, the quick links, the page itself and the footer. Their
 * wording and links come from the page content.
 *
 * The header floats. The green block that holds the quick links starts behind
 * it, and the page's own green opening, the hero or the page header, carries
 * on from there.
 */
export async function SiteShell({ children }: { children: ReactNode }) {
  const content = await getContent();
  const { site } = content;
  const { mainNav, quickLinks, footer } = buildNavigation(content);

  return (
    <>
      <SkipLink />
      <TopBar site={site} />
      <Header site={site} mainNav={mainNav} quickLinks={quickLinks} />
      <div className="header-underlay bg-brand">
        <QuickLinks links={quickLinks} />
      </div>
      {/* A column, so that a short page, such as the not-found page, can
          stretch its background down to the footer. */}
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
        {children}
      </main>
      <Footer site={site} footer={footer} />
    </>
  );
}
