import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { pages } from "@/content/pages";
import { NO_INDEX } from "@/lib/seo";

const page = pages.search;

// Search results are never indexed (spec section 6.7).
export const metadata: Metadata = { title: page.title, robots: NO_INDEX };

export default function SearchPage() {
  return (
    <PageHeader
      title={page.title}
      crumbs={[{ label: page.title, href: "/search" }]}
    />
  );
}
