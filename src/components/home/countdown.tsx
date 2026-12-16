"use client";

import { useEffect, useState } from "react";
import { countdownState } from "@/lib/countdown";

type Labels = {
  heading: string;
  during: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const two = (value: number) => String(value).padStart(2, "0");

/**
 * Days, hours, minutes and seconds to the start of the conference, on the
 * strip of the home page's callout. It draws nothing until the page has
 * loaded, because the server and the visitor's browser would otherwise show
 * different seconds. The numbers are hidden from screen readers, which get
 * one sentence that changes once a minute and is not announced.
 */
export function Countdown({
  start,
  end,
  labels,
}: {
  start: string;
  end: string;
  labels: Labels;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // A one-off read of the clock once the page is in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Keeps the strip's height while the page loads.
  if (now === null) return <div aria-hidden="true" className="mt-5 h-20" />;

  const state = countdownState(now, start, end);
  if (state.phase === "after") return null;
  if (state.phase === "during") {
    return <p className="mt-4 text-lg font-semibold">{labels.during}</p>;
  }

  const units = [
    [state.days, labels.days],
    [state.hours, labels.hours],
    [state.minutes, labels.minutes],
    [state.seconds, labels.seconds],
  ] as const;

  return (
    <div className="mt-5" role="group" aria-label={labels.heading}>
      <p className="text-sm font-semibold tracking-widest uppercase">
        {labels.heading}
      </p>
      <p className="sr-only">
        {state.days} {labels.days}, {state.hours} {labels.hours}
      </p>
      <ul aria-hidden="true" className="mt-2 flex gap-2 sm:gap-3">
        {units.map(([value, label]) => (
          <li
            key={label}
            className="w-16 rounded-2xl bg-footer-bg px-2 py-2 text-center text-footer-text sm:w-20"
          >
            <span className="block text-2xl font-bold tabular-nums sm:text-3xl">
              {two(value)}
            </span>
            <span className="block text-xs tracking-wider uppercase">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
