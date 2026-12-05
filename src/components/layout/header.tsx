import { Search } from "lucide-react";
import { Suspense } from "react";
import { AppLink } from "@/components/ui/app-link";
import { Container } from "@/components/ui/container";
import type { Link, NavItem, Site } from "@/content/types";
import { ui } from "@/content/ui";
import { Logo } from "./logo";
import { MainNav, MainNavView } from "./main-nav";
import { MobileMenu, MobileMenuView } from "./mobile-menu";
import { SearchForm } from "./search-form";

/**
 * The main header (spec section 5.3): one rounded bar that floats over the
 * top of the page and stays in view while the page scrolls. From 1024px it
 * holds the logo, the navigation and the search. The search is a field from
 * 1280px and a link to the search page below that, where a field does not
 * fit. Below 1024px it holds the logo and a menu button.
 *
 * Only the bar itself takes clicks. The space around it lets them through to
 * the page underneath.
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
    <header className="pointer-events-none sticky top-0 z-40">
      <Container className="flex h-(--header-height) items-center">
        <div className="pointer-events-auto relative flex h-14 w-full items-center justify-between gap-3 rounded-full border border-border bg-bg pr-1.5 pl-2 shadow-float lg:h-16 lg:pr-2.5 lg:pl-3">
          <Logo site={site} />
          <div className="hidden lg:block">
            <Suspense
              fallback={
                <MainNavView
                  items={mainNav}
                  label={ui.mainNav}
                  pathname={null}
                />
              }
            >
              <MainNav items={mainNav} label={ui.mainNav} />
            </Suspense>
          </div>
          <div className="hidden w-60 xl:block">
            <SearchForm id="header-search" />
          </div>
          <AppLink
            href="/search"
            className="hidden min-h-11 min-w-11 items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary/90 lg:inline-flex xl:hidden"
          >
            <Search aria-hidden="true" className="size-5" />
            <span className="sr-only">{ui.search}</span>
          </AppLink>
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
        </div>
      </Container>
    </header>
  );
}
