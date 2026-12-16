import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { conferenceEnd, conferenceStart } from "@/content/home";
import type { Home } from "@/content/types";
import { ui } from "@/content/ui";
import { Countdown } from "./countdown";

/**
 * Section 3: a strip in the bright accent green with one message and one
 * button, and the countdown to the conference under the text. Hidden when
 * there is no callout.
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
          <Countdown
            start={conferenceStart}
            end={conferenceEnd}
            labels={{
              heading: ui.countdownHeading,
              during: ui.countdownDuring,
              days: ui.countdownDays,
              hours: ui.countdownHours,
              minutes: ui.countdownMinutes,
              seconds: ui.countdownSeconds,
            }}
          />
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
