import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { pages } from "@/content/pages";

const page = pages.downloads;

export const metadata: Metadata = { title: page.title };

export default function DownloadsPage() {
  return (
    <PageHeader
      title={page.title}
      intro={page.intro}
      crumbs={[{ label: page.title, href: "/downloads" }]}
    />
  );
}
