import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Home } from "@/content/types";

/**
 * Section 3: a strip in the bright accent green with one message and one
 * button. Hidden when there is none.
 */
export function Callout({ callout }: { callout: Home["callout"] }) {
  if (!callout) return null;

  return (
    <section
      data-section="callout"
      className="on-accent bg-accent text-on-accent"
    >
      <Container className="flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between md:gap-8 lg:py-10">
        <div>
          <h2 className="text-h3">{callout.heading}</h2>
          <p className="mt-1 max-w-3xl">{callout.text}</p>
        </div>
        <ButtonLink
          href={callout.link.href}
          variant="onAccent"
          className="shrink-0"
        >
          {callout.link.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
