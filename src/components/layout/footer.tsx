import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { cacheLife } from "next/cache";
import Image from "next/image";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Footer as FooterLinks, Site } from "@/content/types";
import { ui } from "@/content/ui";
import { nairobiYear, telHref } from "@/lib/format";
import logo from "../../../public/brand/logo-192.png";
import { SocialIcon, socialNames } from "./social-icon";

const heading = "text-label text-footer-text";
const footerLink =
  "inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline";

/**
 * The year changes once a year, so it is worked out once a day at most. It is
 * kept for 30 days, like the notices, so that the footer never shortens how
 * long a page stays available when the database cannot be reached.
 */
async function CopyrightYear() {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 86400, expire: 2592000 });
  return nairobiYear(new Date());
}

function LinkColumn({ column }: { column: FooterLinks["columns"][number] }) {
  if (column.links.length === 0) return null;

  return (
    <div>
      <h2 className={heading}>{column.heading}</h2>
      <ul className="mt-3">
        {column.links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <AppLink href={link.href} className={footerLink}>
              {link.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The footer (spec section 5.6): brand block, two lists of links, contact
 * details, and a bottom bar. A block with nothing in it is left out.
 */
export function Footer({ site, footer }: { site: Site; footer: FooterLinks }) {
  const featuredLinks = footer.featuredLinks.slice(0, 3);
  const physicalAddress = site.physicalAddress.filter((line) => line.trim());

  return (
    <footer className="on-dark bg-footer-bg text-footer-text">
      <Container className="grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr] lg:py-16">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={logo}
              alt=""
              width={64}
              height={64}
              className="size-16 shrink-0"
            />
            <p className="font-display text-2xl leading-tight font-extrabold tracking-tight">
              {site.shortName}
            </p>
          </div>
          {site.tagline && (
            <p className="mt-5 text-lg leading-snug font-semibold">
              {site.tagline}
            </p>
          )}
          {site.description && (
            <p className="mt-3 text-sm text-footer-text/80">
              {site.description}
            </p>
          )}
          {footer.cta?.label && (
            <ButtonLink
              href={footer.cta.href}
              variant="onDark"
              className="mt-6"
            >
              {footer.cta.label}
            </ButtonLink>
          )}
          {featuredLinks.length > 0 && (
            <ul className="mt-4">
              {featuredLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <AppLink href={link.href} className={footerLink}>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-accent"
                    />
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          )}
          {site.socials.length > 0 && (
            <ul aria-label={ui.followUs} className="mt-4 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <li key={social.platform}>
                  <AppLink
                    href={social.href}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-footer-text/30 px-3 hover:border-footer-text"
                  >
                    <SocialIcon platform={social.platform} />
                    <span
                      className={
                        social.platform === "instagram" ? "sr-only" : undefined
                      }
                    >
                      {socialNames[social.platform]}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        <LinkColumn column={footer.columns[0]} />
        <LinkColumn column={footer.columns[1]} />

        <div>
          <h2 className={heading}>{ui.getInTouch}</h2>
          <ul className="mt-3 space-y-1">
            {physicalAddress.length > 0 && (
              <li className="flex gap-2 py-2">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-accent"
                />
                <address className="not-italic">
                  {physicalAddress.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            )}
            {site.phones.slice(0, 2).map((phone) => (
              <li key={phone}>
                <a href={telHref(phone)} className={footerLink}>
                  <Phone
                    aria-hidden="true"
                    className="size-4 shrink-0 text-accent"
                  />
                  {phone}
                </a>
              </li>
            ))}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className={footerLink}>
                  <Mail
                    aria-hidden="true"
                    className="size-4 shrink-0 text-accent"
                  />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
            )}
            {site.postalAddress && (
              <li className="py-2 text-sm text-footer-text/80">
                <span className="block font-semibold">{ui.postalAddress}</span>
                {site.postalAddress}
              </li>
            )}
          </ul>
        </div>
      </Container>

      <div className="border-t border-footer-text/15">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 text-sm">
          <p>
            &copy; <CopyrightYear /> {site.name}
          </p>
          <a href="#top" className={footerLink}>
            {ui.backToTop}
            <ArrowUp aria-hidden="true" className="size-4 shrink-0" />
          </a>
        </Container>
      </div>
    </footer>
  );
}
