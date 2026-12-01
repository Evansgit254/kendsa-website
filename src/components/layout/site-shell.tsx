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
      <QuickLinks links={quickLinks} />
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer site={site} footer={footer} />
    </>
  );
}
