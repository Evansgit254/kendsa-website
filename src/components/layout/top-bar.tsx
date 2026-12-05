import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Site } from "@/content/types";
import { ui } from "@/content/ui";
import { telHref } from "@/lib/format";
import { ThemeSwitch } from "./theme-switch";

const contactLink =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 font-medium hover:bg-on-brand/10";

/**
 * The contact bar above the header. Below 640px the phone and email show as
 * icons, with their text kept for screen readers. From 1024px the
 * association's full name sits beside the theme switch.
 */
export function TopBar({ site }: { site: Site }) {
  return (
    <div id="top" className="on-brand bg-brand-deep text-sm text-on-brand">
      <Container className="flex items-center justify-between gap-2">
        <ul className="-ml-3 flex items-center sm:gap-1">
          {site.phones.slice(0, 2).map((phone) => (
            <li key={phone}>
              <a href={telHref(phone)} className={contactLink}>
                <Phone aria-hidden="true" className="size-4 shrink-0" />
                <span className="sr-only">{ui.call} </span>
                <span className="sr-only sm:not-sr-only">{phone}</span>
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className={contactLink}>
              <Mail aria-hidden="true" className="size-4 shrink-0" />
              <span className="sr-only">{ui.email} </span>
              <span className="sr-only sm:not-sr-only">{site.email}</span>
            </a>
          </li>
        </ul>
        <div className="-mr-3 flex items-center gap-2">
          <p className="hidden text-xs font-semibold tracking-wide text-on-brand-muted lg:block">
            {site.name}
          </p>
          <ThemeSwitch
            labels={{ toDark: ui.switchToDark, toLight: ui.switchToLight }}
          />
        </div>
      </Container>
    </div>
  );
}
