import type { Metadata } from "next";
import { Callout } from "@/components/home/callout";
import { ContactCta } from "@/components/home/contact-cta";
import { FeaturedLinks } from "@/components/home/featured-links";
import { Hero } from "@/components/home/hero";
import { ImageBand } from "@/components/home/image-band";
import { LatestNotices } from "@/components/home/latest-notices";
import { ServicesGrid } from "@/components/home/services-grid";
import { TrustCards } from "@/components/home/trust-cards";
import { Values } from "@/components/home/values";
import { JsonLd } from "@/components/ui/json-ld";
import { getContent } from "@/lib/data";
import { getSiteUrl, pageMetadata } from "@/lib/seo";
import { organizationLd, websiteLd } from "@/lib/structured-data";

// The home page's title is the short name, then the full name (spec section
// 11.1). Both are what people search for, and together they fit in a result.
export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  const title = `${site.shortName} | ${site.name}`;
  return {
    ...pageMetadata({
      title,
      description: site.description,
      path: "/",
      siteName: site.name,
    }),
    title: { absolute: title },
  };
}

// The nine sections of the home page, in the order of spec section 6.1.
export default async function HomePage() {
  const { home, services, site } = await getContent();

  return (
    <>
      <JsonLd data={organizationLd(site, getSiteUrl())} />
      <JsonLd data={websiteLd(site, getSiteUrl())} />
      <Hero hero={home.hero} />
      <ImageBand band={home.band} />
      <Callout callout={home.callout} />
      <ServicesGrid heading={home.servicesHeading} services={services} />
      <TrustCards trust={home.trust} />
      <LatestNotices heading={home.noticesHeading} />
      <FeaturedLinks featured={home.featured} />
      <Values values={home.values} />
      <ContactCta cta={home.cta} email={site.email} phone={site.phones[0]} />
    </>
  );
}
