import { Container } from "@/components/ui/container";
import { SiteImage } from "@/components/ui/site-image";
import type { Home } from "@/content/types";

/**
 * Section 2: a full-width photo carrying the two-line tagline in large
 * type. The dark layer over the photo keeps the text readable whatever the
 * photo is.
 */
export function ImageBand({ band }: { band: Home["band"] }) {
  return (
    <section data-section="band" className="relative">
      <SiteImage
        image={band.image}
        width={2100}
        height={900}
        sizes="100vw"
        className="aspect-4/3 max-h-[34rem] w-full object-cover md:aspect-21/9"
      />
      <div className="on-dark absolute inset-0 flex items-center bg-footer-bg/65">
        <Container>
          <p className="max-w-4xl text-h1 text-footer-text">
            <span className="block">{band.lineOne}</span>
            <span className="block">{band.lineTwo}</span>
          </p>
        </Container>
      </div>
    </section>
  );
}
