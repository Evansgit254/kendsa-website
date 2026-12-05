import {
  Clock,
  ExternalLink,
  Mail,
  Mailbox,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";
import { SocialIcon, socialNames } from "@/components/layout/social-icon";
import { AppLink } from "@/components/ui/app-link";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SiteImage } from "@/components/ui/site-image";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { getContent } from "@/lib/data";
import { telHref } from "@/lib/format";
import { isRemoteUrl } from "@/lib/images";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () => innerPageMetadata("contact", "/contact");

const icon = "size-5 shrink-0";
const term = "text-text-muted flex items-center gap-3 text-sm font-semibold";
// Lined up with the label, clear of the icon.
const detail = "mt-1 pl-8";
const contactLink =
  "text-primary font-semibold underline-offset-4 hover:underline";

// The physical address, the contact details with any social media accounts,
// and a map (spec section 6.6). There is no form. A block with nothing in it
// is left out, and without a map the page is one column.
export default async function ContactPage() {
  const { pages, site } = await getContent();
  const page = pages.contact;
  const physicalAddress = site.physicalAddress.filter((line) => line.trim());
  const postalAddress = site.postalAddress.trim();
  // The map needs both its link and its picture.
  const mapImage = site.mapImage;
  const mapUrl = mapImage ? site.mapUrl.trim() : "";

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/contact" }]}
      />
      <div className="bg-surface">
        <Container
          className={cx(
            "grid gap-6 py-10 lg:py-16",
            mapUrl && "lg:grid-cols-2",
          )}
        >
          <div className={cx("space-y-6", !mapUrl && "max-w-3xl")}>
            {physicalAddress.length > 0 && (
              <Card tone="plain">
                <h2 className="text-h3">{ui.visitUs}</h2>
                <div className="mt-3 flex gap-3">
                  <MapPin
                    aria-hidden="true"
                    className={`${icon} mt-0.5 text-text-muted`}
                  />
                  <address className="not-italic">
                    {physicalAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </Card>
            )}

            <Card tone="plain">
              <h2 className="text-h3">{ui.contactDetails}</h2>
              <dl className="mt-2 divide-y divide-border">
                {site.phones.length > 0 && (
                  <div className="py-3">
                    <dt className={term}>
                      <Phone aria-hidden="true" className={icon} />
                      {ui.phone}
                    </dt>
                    {site.phones.slice(0, 2).map((phone) => (
                      <dd key={phone} className={detail}>
                        <a href={telHref(phone)} className={contactLink}>
                          {phone}
                        </a>
                      </dd>
                    ))}
                  </div>
                )}
                {site.email && (
                  <div className="py-3">
                    <dt className={term}>
                      <Mail aria-hidden="true" className={icon} />
                      {ui.email}
                    </dt>
                    <dd className={detail}>
                      <a
                        href={`mailto:${site.email}`}
                        className={`${contactLink} break-all`}
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                )}
                {postalAddress && (
                  <div className="py-3">
                    <dt className={term}>
                      <Mailbox aria-hidden="true" className={icon} />
                      {ui.postalAddress}
                    </dt>
                    <dd className={detail}>{postalAddress}</dd>
                  </div>
                )}
                {site.hours?.trim() && (
                  <div className="py-3">
                    <dt className={term}>
                      <Clock aria-hidden="true" className={icon} />
                      {ui.openingHours}
                    </dt>
                    <dd className={detail}>{site.hours}</dd>
                  </div>
                )}
                {site.socials.length > 0 && (
                  <div className="py-3">
                    <dt className={term}>
                      <Share2 aria-hidden="true" className={icon} />
                      {ui.followUs}
                    </dt>
                    <dd className={detail}>
                      <ul className="flex flex-wrap gap-2 pt-1">
                        {site.socials.map((social) => (
                          <li key={social.platform}>
                            <AppLink
                              href={social.href}
                              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 font-semibold text-primary hover:border-primary"
                            >
                              <SocialIcon platform={social.platform} />
                              {socialNames[social.platform]}
                            </AppLink>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
              </dl>
            </Card>
          </div>

          {/* A still picture of the map that opens Google Maps. No embedded map. */}
          {mapUrl && mapImage && (
            <section aria-labelledby="map-title">
              <h2 id="map-title" className="text-h3">
                {ui.findUs}
              </h2>
              <SiteImage
                image={mapImage}
                width={1200}
                height={675}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="mt-4 aspect-video w-full rounded-2xl border border-border object-cover"
              />
              <p className="mt-3">
                {isRemoteUrl(mapUrl) ? (
                  <AppLink
                    href={mapUrl}
                    className={`${contactLink} inline-flex min-h-11 items-center gap-2`}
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
