import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import type { Link, NavItem, Site } from "@/content/types";
import { ui } from "@/content/ui";
import { Logo } from "./logo";
import { MainNav, MainNavView } from "./main-nav";
import { MobileMenu, MobileMenuView } from "./mobile-menu";
import { SearchForm } from "./search-form";

/**
 * The main header (spec section 5.3). From 1024px: the logo and the search
 * field, with the navigation in a row under them. Below that: the logo and a
 * menu button.
 *
 * The navigation marks the current page, which means reading the address.
 * Next.js delivers anything that does so a moment after the rest of the page.
 * So the first HTML holds the same navigation without a current page, which
 * keeps the header from jumping and works with JavaScript switched off, and
 * the marked version takes its place.
 */
export function Header({
  site,
  mainNav,
  quickLinks,
}: {
  site: Site;
  mainNav: NavItem[];
  quickLinks: Link[];
}) {
  const menuLabels = {
    menu: ui.menu,
    mainNav: ui.mainNav,
    quickLinks: ui.quickLinks,
  };

  return (
    <header className="relative border-b border-border bg-bg">
      <Container className="flex items-center justify-between gap-4 py-3 lg:py-4">
        <Logo site={site} />
        <div className="hidden w-full max-w-sm lg:block">
          <SearchForm id="header-search" />
        </div>
        <div className="lg:hidden">
          <Suspense
            fallback={
              <MobileMenuView
                items={mainNav}
                quickLinks={quickLinks}
                labels={menuLabels}
                pathname={null}
              >
                <SearchForm id="menu-search" />
              </MobileMenuView>
            }
          >
            <MobileMenu
              items={mainNav}
              quickLinks={quickLinks}
              labels={menuLabels}
            >
              <SearchForm id="menu-search" />
            </MobileMenu>
          </Suspense>
        </div>
      </Container>
      <div className="hidden border-t border-border lg:block">
        <Container>
          <Suspense
            fallback={
              <MainNavView items={mainNav} label={ui.mainNav} pathname={null} />
            }
          >
            <MainNav items={mainNav} label={ui.mainNav} />
          </Suspense>
        </Container>
      </div>
    </header>
  );
}
