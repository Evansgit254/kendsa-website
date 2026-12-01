import type { MetadataRoute } from "next";
import { isIndexingAllowed } from "@/lib/seo";

// Until launch day this tells every crawler to stay out (spec section 11.4).
export default function robots(): MetadataRoute.Robots {
  if (!isIndexingAllowed()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" } };
}
