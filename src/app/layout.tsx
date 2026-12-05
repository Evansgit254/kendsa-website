import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { ThemeScript } from "@/components/layout/theme-script";
import { getContent } from "@/lib/data";
import { analyticsId, getSiteUrl, realText, siteRobots } from "@/lib/seo";
import "./globals.css";

// Two typefaces, both served from the site itself (spec section 10.3): Inter
// for text and Plus Jakarta Sans for headings.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// What every page starts from. Each page then sets its own title, description,
// canonical address and share preview with pageMetadata().
export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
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
}

// The document every page sits in. The public pages add the site's header and
// footer in src/app/(site)/layout.tsx, and the admin dashboard has its own.
export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = analyticsId();

  return (
    // The boundary around the whole document changes nothing for pages that
    // are built ahead of time. For a page that is worked out on each request,
    // such as search, it makes the server wait and send the finished page in
    // one piece, so that search works with JavaScript switched off.
    <Suspense>
      {/* The theme script changes an attribute on <html> before React starts,
          so React is told not to treat that difference as an error. */}
      <html
        lang="en"
        className={`${inter.variable} ${jakarta.variable}`}
        suppressHydrationWarning
      >
        <head>
          <ThemeScript />
        </head>
        <body className="flex min-h-dvh flex-col antialiased">{children}</body>
        {/* Google Analytics loads only on the launched site, and only when a
            measurement ID is set (spec section 11.5). */}
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </html>
    </Suspense>
  );
}
