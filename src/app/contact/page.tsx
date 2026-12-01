import {
  Clock,
  ExternalLink,
  Mail,
  Mailbox,
  MapPin,
  Phone,
} from "lucide-react";
import type { Metadata } from "next";
import { AppLink } from "@/components/ui/app-link";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SiteImage } from "@/components/ui/site-image";
import { pages } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { telHref } from "@/lib/format";
import { isRemoteUrl } from "@/lib/images";

const page = pages.contact;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/contact",
});

const icon = "size-5 shrink-0";
const term = "text-text-muted flex items-center gap-3 text-sm font-semibold";
// Lined up with the label, clear of the icon.
const detail = "mt-1 pl-8";
const contactLink =
  "text-primary font-semibold underline-offset-4 hover:underline";

// The physical address, the contact details and a map (spec section 6.6).
// There is no form. A block with nothing in it is left out.
export default function ContactPage() {
  const physicalAddress = site.physicalAddress.filter((line) => line.trim());
  const postalAddress = site.postalAddress.trim();
  const mapUrl = site.mapUrl.trim();

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/contact" }]}
      />
      <Container className="grid gap-6 py-10 lg:grid-cols-2 lg:py-16">
        <div className="space-y-6">
          {physicalAddress.length > 0 && (
            <Card>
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

          <Card>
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
            </dl>
          </Card>
        </div>

        {/* A still picture of the map that opens Google Maps. No embedded map. */}
        {mapUrl && (
          <section aria-labelledby="map-title">
            <h2 id="map-title" className="text-h3">
              {ui.findUs}
            </h2>
            <SiteImage
              image={site.mapImage}
              width={1200}
              height={675}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="mt-4 aspect-video w-full rounded-lg border border-border object-cover"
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
    </>
  );
}
