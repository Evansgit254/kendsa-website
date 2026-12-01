import type { NextConfig } from "next";
import {
  isLaunchedWithoutDatabase,
  MISSING_DATABASE_MESSAGE,
} from "./src/lib/env";

// A launched site must never show sample data (spec section 8.5), so the build
// stops here if it would.
if (isLaunchedWithoutDatabase()) {
  throw new Error(MISSING_DATABASE_MESSAGE);
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    // Notices and downloads (spec section 8.4). A page is refreshed in the
    // background at most every 10 minutes. If the database cannot be reached,
    // the last good copy keeps being served for up to 30 days.
    content: {
      stale: 300,
      revalidate: 600,
      expire: 60 * 60 * 24 * 30,
    },
  },
  async headers() {
    return [
      {
        // Response headers for every route (spec section 12.4).
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Page 1 of the notices list is the list itself (spec section 4).
      { source: "/news/page/1", destination: "/news", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
