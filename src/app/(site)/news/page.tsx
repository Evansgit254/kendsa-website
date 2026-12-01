import { innerPageMetadata } from "@/lib/page-metadata";
import { NoticesListing } from "./notices-listing";

export const generateMetadata = () => innerPageMetadata("news", "/news");

export default function NewsPage() {
  return <NoticesListing page={1} />;
}
