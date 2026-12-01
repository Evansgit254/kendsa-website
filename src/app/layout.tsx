import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { QuickLinks } from "@/components/layout/quick-links";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeScript } from "@/components/layout/theme-script";
import { TopBar } from "@/components/layout/top-bar";
import { site } from "@/content/site";
import { analyticsId, getSiteUrl, realText, siteRobots } from "@/lib/seo";
import "./globals.css";

// One typeface, served from the site itself (spec section 10.3).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// What every page starts from. Each page then sets its own title, description,
// canonical address and share preview with pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: site.name, template: `%s | ${site.shortName}` },
  description: realText(site.description),
  robots: siteRobots(),
  openGraph: { siteName: site.name, locale: "en_KE", type: "website" },
  twitter: { card: "summary_large_image" },
  // Search Console, when it cannot be verified with a DNS record.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = analyticsId();

  return (
    // The boundary around the whole document changes nothing for pages that
    // are built ahead of time. For the search page, which is worked out on
    // each request, it makes the server wait and send the finished page in
    // one piece, so that search works with JavaScript switched off.
    <Suspense>
      {/* The theme script changes an attribute on <html> before React starts,
          so React is told not to treat that difference as an error. */}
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
        {/* Google Analytics loads only on the launched site, and only when a
            measurement ID is set (spec section 11.5). */}
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </html>
    </Suspense>
  );
}
