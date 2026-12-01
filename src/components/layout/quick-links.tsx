import { ArrowRight } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { Container } from "@/components/ui/container";
import { quickLinks } from "@/content/navigation";
import { ui } from "@/content/ui";

/**
 * The slim row of shortcuts under the header. On a narrow screen it scrolls
 * sideways instead of wrapping (spec section 5.4).
 */
export function QuickLinks() {
  const links = quickLinks.slice(0, 4);
  if (links.length === 0) return null;

  return (
    <nav
      aria-label={ui.quickLinks}
      className="border-b border-border bg-surface"
    >
      <Container>
        <ul className="flex gap-x-6 overflow-x-auto text-sm whitespace-nowrap">
          {links.map((link) => (
            <li key={link.href}>
              <AppLink
                href={link.href}
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </AppLink>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
