import Image from "next/image";
import Link from "next/link";
import type { Site } from "@/content/types";
import logo from "../../../public/brand/logo-192.png";

/**
 * The logo with "KENDSA" beside it, linking to the home page. The lettering
 * inside the badge cannot be read at this size, so the name is set as text
 * (spec section 9.2). From 1024px the full name sits under it.
 */
export function Logo({ site }: { site: Pick<Site, "name" | "shortName"> }) {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-md">
      <Image
        src={logo}
        alt=""
        width={48}
        height={48}
        className="size-10 shrink-0 lg:size-12"
      />
      <span className="flex flex-col">
        <span className="text-xl leading-tight font-bold tracking-tight lg:text-2xl">
          {site.shortName}
        </span>
        <span className="hidden max-w-64 text-xs leading-snug text-text-muted lg:block">
          {site.name}
        </span>
      </span>
    </Link>
  );
}
