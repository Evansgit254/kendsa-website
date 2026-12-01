import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SiteImage } from "@/components/ui/site-image";
import type { Home } from "@/content/types";

/** Section 1: headline, introduction and two buttons, with a photo beside them from 1024px. */
export function Hero({ hero }: { hero: Home["hero"] }) {
  return (
    <section data-section="hero" className="border-b border-border">
      <Container className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div>
          <h1 className="text-h1">{hero.headline}</h1>
          <p className="mt-4 max-w-xl text-lg text-text-muted">{hero.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={hero.primary.href}>
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
        {/* The only image on the site that is loaded ahead of the rest. */}
        <SiteImage
          image={hero.image}
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload
          className="aspect-4/3 w-full rounded-lg object-cover"
        />
      </Container>
    </section>
  );
}
