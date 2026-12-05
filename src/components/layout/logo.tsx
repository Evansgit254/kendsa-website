import Image from "next/image";
import Link from "next/link";
import type { Site } from "@/content/types";
import logo from "../../../public/brand/logo-192.png";

/**
 * The logo with "KENDSA" beside it, linking to the home page. The lettering
 * inside the badge cannot be read at this size, so the name is set as text
 * (spec section 9.2). The full name is in the top bar.
 */
export function Logo({ site }: { site: Pick<Site, "shortName"> }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-full">
      <Image
        src={logo}
        alt=""
        width={48}
        height={48}
        className="size-10 shrink-0 lg:size-12"
      />
      <span className="font-display text-xl leading-none font-extrabold tracking-tight text-primary lg:text-2xl">
        {site.shortName}
      </span>
    </Link>
  );
}
