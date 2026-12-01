import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Site } from "@/content/types";
import { ui } from "@/content/ui";
import { telHref } from "@/lib/format";
import { ThemeSwitch } from "./theme-switch";

const contactLink =
  "hover:bg-footer-text/10 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 font-medium";

/**
 * The contact bar above the header. Below 640px the phone and email show as
 * icons, with their text kept for screen readers.
 */
export function TopBar({ site }: { site: Site }) {
  return (
    <div id="top" className="on-dark bg-footer-bg text-sm text-footer-text">
      <Container className="flex items-center justify-between gap-2">
        <ul className="-ml-2 flex items-center sm:gap-2">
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
        <div className="-mr-2">
          <ThemeSwitch
            labels={{ toDark: ui.switchToDark, toLight: ui.switchToLight }}
          />
        </div>
      </Container>
    </div>
  );
}
