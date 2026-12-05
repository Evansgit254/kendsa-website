import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SiteImage } from "@/components/ui/site-image";
import type { Home } from "@/content/types";

/**
 * Section 1: headline, introduction and two buttons on the deep green brand
 * surface, with a photo beside them from 1024px. The green carries on from
 * the block the header floats over.
 */
export function Hero({ hero }: { hero: Home["hero"] }) {
  return (
    <section data-section="hero" className="on-brand bg-brand text-on-brand">
      <Container className="grid items-center gap-10 pt-6 pb-14 lg:grid-cols-2 lg:gap-14 lg:pt-10 lg:pb-24">
        <div>
          <h1 className="text-display">{hero.headline}</h1>
          <p className="mt-5 max-w-xl text-lg text-on-brand-muted">
            {hero.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={hero.primary.href} variant="onBrand">
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="onBrandGhost">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
        <div className="relative">
          {/* A soft shape behind the photo, for depth. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-on-brand/20 bg-accent/40 max-sm:hidden"
          />
          {/* The only image on the site that is loaded ahead of the rest. */}
          <SiteImage
            image={hero.image}
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
            className="relative aspect-4/3 w-full rounded-3xl border-4 border-on-brand/25 object-cover shadow-float"
          />
        </div>
      </Container>
    </section>
  );
}
