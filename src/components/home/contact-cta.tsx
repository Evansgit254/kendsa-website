import { Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Home } from "@/content/types";
import { telHref } from "@/lib/format";

type Props = {
  cta: Home["cta"];
  email: string;
  /** The main phone number, shown as a second button. */
  phone?: string;
};

/**
 * Section 9: a heading and short text on the deep green brand surface, with
 * one button that starts an email and one that calls.
 */
export function ContactCta({ cta, email, phone }: Props) {
  return (
    <section data-section="contact" className="on-brand bg-brand text-on-brand">
      <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-20">
        <div>
          <h2 className="text-display">{cta.heading}</h2>
          <p className="mt-3 max-w-2xl text-lg text-on-brand-muted">
            {cta.text}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <ButtonLink href={`mailto:${email}`} variant="onBrand">
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            {cta.buttonLabel}
          </ButtonLink>
          {phone && (
            <ButtonLink href={telHref(phone)} variant="onBrandGhost">
              <Phone aria-hidden="true" className="size-5 shrink-0" />
              {phone}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
