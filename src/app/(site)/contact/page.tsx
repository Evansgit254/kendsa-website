import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  Mailbox,
  MapPin,
  Phone,
  Share2,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { SocialIcon, socialNames } from "@/components/layout/social-icon";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SiteImage } from "@/components/ui/site-image";
import { ui } from "@/content/ui";
import { getContent } from "@/lib/data";
import { telHref } from "@/lib/format";
import { isRemoteUrl } from "@/lib/images";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => innerPageMetadata("contact", "/contact");

const iconTile =
  "flex size-12 shrink-0 items-center justify-center rounded-xl bg-surface text-primary";

/** One way to reach the association: an icon, its name, the detail and a button. */
function ContactCard({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Card tone="plain" className="flex h-full flex-col lg:p-8">
      <span aria-hidden="true" className={iconTile}>
        <Icon className="size-6" />
      </span>
      <h3 className="mt-6 text-h3">{title}</h3>
      <div className="mt-1 text-lg break-words text-text-muted">{children}</div>
      {action && <div className="mt-auto pt-6">{action}</div>}
    </Card>
  );
}

// The ways to reach the association (spec section 6.6): a card each for the
// phone, the email address and whatever else the content holds, then the
// social media accounts, then a map if there is an office to find. There is
// no form. A card with nothing in it is left out.
//
// The layout follows the design made in Google Stitch.
export default async function ContactPage() {
  const { pages, site } = await getContent();
  const page = pages.contact;
  const physicalAddress = site.physicalAddress.filter((line) => line.trim());
  const postalAddress = site.postalAddress.trim();
  const hours = site.hours?.trim();
  // The map needs both its link and its picture.
  const mapImage = site.mapImage;
  const mapUrl = mapImage ? site.mapUrl.trim() : "";

  return (
    <>
      <PageHeader
        title={page.title}
        crumbs={[{ label: page.title, href: "/contact" }]}
      />
      <div className="bg-surface">
        <Container className="py-10 lg:py-16">
          <h2 className="max-w-3xl text-h2">
            {page.intro?.trim() || ui.contactDetails}
          </h2>

          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {site.phones.slice(0, 2).map((phone) => (
              <li key={phone}>
                <ContactCard
                  icon={Phone}
                  title={ui.phone}
                  action={
                    <ButtonLink href={telHref(phone)}>
                      {ui.call}
                      <span className="sr-only"> {phone}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </ButtonLink>
                  }
                >
                  {phone}
                </ContactCard>
              </li>
            ))}
            {site.email && (
              <li>
                <ContactCard
                  icon={Mail}
                  title={ui.email}
                  action={
                    <ButtonLink href={`mailto:${site.email}`}>
                      {ui.emailUs}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </ButtonLink>
                  }
                >
                  <span className="break-all">{site.email}</span>
                </ContactCard>
              </li>
            )}
            {postalAddress && (
              <li>
                <ContactCard icon={Mailbox} title={ui.postalAddress}>
                  {postalAddress}
                </ContactCard>
              </li>
            )}
            {physicalAddress.length > 0 && (
              <li>
                <ContactCard icon={MapPin} title={ui.visitUs}>
                  <address className="not-italic">
                    {physicalAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </ContactCard>
              </li>
            )}
            {hours && (
              <li>
                <ContactCard icon={Clock} title={ui.openingHours}>
                  {hours}
                </ContactCard>
              </li>
            )}
          </ul>

          {site.socials.length > 0 && (
            <Card
              tone="plain"
              className="mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between lg:mt-6 lg:p-8"
            >
              <div className="flex items-center gap-5">
                <span aria-hidden="true" className={iconTile}>
                  <Share2 className="size-6" />
                </span>
                <h3 className="text-h3">{ui.followUs}</h3>
              </div>
              <ul className="flex flex-wrap gap-3">
                {site.socials.map((social) => (
                  <li key={social.platform}>
                    <AppLink
                      href={social.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-5 font-semibold text-primary hover:bg-primary hover:text-on-primary"
                    >
                      <SocialIcon platform={social.platform} />
                      {socialNames[social.platform]}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* A still picture of the map that opens Google Maps. No embedded map. */}
          {mapUrl && mapImage && (
            <section aria-labelledby="map-title" className="mt-12 lg:mt-16">
              <h2 id="map-title" className="text-h2">
                {ui.findUs}
              </h2>
              <SiteImage
                image={mapImage}
                width={1600}
                height={685}
                sizes="(min-width: 1280px) 1136px, 100vw"
                className="mt-6 aspect-video w-full rounded-3xl border border-border object-cover shadow-card lg:aspect-21/9"
              />
              <p className="mt-3">
                {isRemoteUrl(mapUrl) ? (
                  <AppLink
                    href={mapUrl}
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {ui.openMap}
                    <ExternalLink
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  </AppLink>
                ) : (
                  // Until the client sends the link, its placeholder shows as text.
                  <span className="text-text-muted">{mapUrl}</span>
                )}
              </p>
            </section>
          )}
        </Container>
      </div>
    </>
  );
}
