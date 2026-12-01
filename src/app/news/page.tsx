import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { NoticesListing } from "./notices-listing";

export const metadata: Metadata = pageMetadata({
  title: pages.news.title,
  description: pages.news.description,
  path: "/news",
});

export default function NewsPage() {
  return <NoticesListing page={1} />;
}
