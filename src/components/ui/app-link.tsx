import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ui } from "@/content/ui";
import { linkKind } from "@/lib/nav";

type Props = Omit<ComponentProps<"a">, "href" | "children" | "target"> & {
  href: string;
  children: ReactNode;
  /** Open in a new tab even though the address is on this site, as file links do. */
  newTab?: boolean;
};

/**
 * Every link on the site goes through here. A link to another site, or one
 * marked `newTab`, opens in a new tab and says so to screen readers.
 */
export function AppLink({ href, children, newTab = false, ...rest }: Props) {
  const kind = linkKind(href);

  if (kind === "external" || newTab) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> ({ui.opensInNewTab})</span>
      </a>
    );
  }

  if (kind === "contact") {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
