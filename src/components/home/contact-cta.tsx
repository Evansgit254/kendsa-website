import { Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Home } from "@/content/types";
import { telHref } from "@/lib/format";

type Props = {
  cta: Home["cta"];
  email: string;
  /** The main phone number, shown as a link beside the button. */
  phone?: string;
};

/** Section 9: a heading, short text and one button that starts an email. */
export function ContactCta({ cta, email, phone }: Props) {
  return (
    <Section
      data-section="contact"
      tone="surface"
      className="border-t border-border"
    >
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div>
          <h2 className="text-h2">{cta.heading}</h2>
          <p className="mt-3 max-w-2xl text-lg text-text-muted">{cta.text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={`mailto:${email}`}>
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            {cta.buttonLabel}
          </ButtonLink>
          {phone && (
            <a
              href={telHref(phone)}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
            >
              <Phone aria-hidden="true" className="size-5 shrink-0" />
              {phone}
            </a>
          )}
        </div>
      </Container>
    </Section>
  );
}
