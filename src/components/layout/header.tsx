import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { mainNav, quickLinks } from "@/content/navigation";
import { ui } from "@/content/ui";
import { Logo } from "./logo";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";
import { SearchForm } from "./search-form";

/**
 * The main header (spec section 5.3). From 1024px: the logo and the search
 * field, with the navigation in a row under them. Below that: the logo and a
 * menu button.
 *
 * The two navigation components read the current address to mark the current
 * page. Next.js asks for a Suspense boundary around anything that does.
 */
export function Header() {
  return (
    <header className="relative border-b border-border bg-bg">
      <Container className="flex items-center justify-between gap-4 py-3 lg:py-4">
        <Logo />
        <div className="hidden w-full max-w-sm lg:block">
          <SearchForm id="header-search" />
        </div>
        <div className="lg:hidden">
          <Suspense fallback={null}>
            <MobileMenu
              items={mainNav}
              quickLinks={quickLinks}
              labels={{
                menu: ui.menu,
                mainNav: ui.mainNav,
                quickLinks: ui.quickLinks,
              }}
            >
              <SearchForm id="menu-search" />
            </MobileMenu>
          </Suspense>
        </div>
      </Container>
      <div className="hidden border-t border-border lg:block">
        <Container>
          <Suspense fallback={null}>
            <MainNav items={mainNav} label={ui.mainNav} />
          </Suspense>
        </Container>
      </div>
    </header>
  );
}
