import type { NextConfig } from "next";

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
