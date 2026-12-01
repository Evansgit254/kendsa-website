import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { QuickLinks } from "@/components/layout/quick-links";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeScript } from "@/components/layout/theme-script";
import { TopBar } from "@/components/layout/top-bar";
import { site } from "@/content/site";
import { getSiteUrl, siteRobots } from "@/lib/seo";
import "./globals.css";

// One typeface, served from the site itself (spec section 10.3).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: site.name, template: `%s | ${site.shortName}` },
  robots: siteRobots(),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The theme script changes an attribute on <html> before React starts, so
    // React is told not to treat that difference as an error.
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <SkipLink />
        <TopBar />
        <Header />
        <QuickLinks />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
