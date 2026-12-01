import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { NoticesListing } from "./notices-listing";

export const metadata: Metadata = { title: pages.news.title };

export default function NewsPage() {
  return <NoticesListing page={1} />;
}
