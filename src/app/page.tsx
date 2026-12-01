import { Callout } from "@/components/home/callout";
import { ContactCta } from "@/components/home/contact-cta";
import { FeaturedLinks } from "@/components/home/featured-links";
import { Hero } from "@/components/home/hero";
import { ImageBand } from "@/components/home/image-band";
import { LatestNotices } from "@/components/home/latest-notices";
import { ServicesGrid } from "@/components/home/services-grid";
import { TrustCards } from "@/components/home/trust-cards";
import { Values } from "@/components/home/values";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";

// The nine sections of the home page, in the order of spec section 6.1.
export default function HomePage() {
  return (
    <>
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
