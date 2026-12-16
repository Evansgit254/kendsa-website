// The countdown on the home page (spec section 6.1).

export type CountdownState =
  | {
      phase: "before";
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    }
  | { phase: "during" }
  | { phase: "after" };

/**
 * What the countdown shows at `now`: the time left until `start`, a message
 * while the event runs, or nothing once `end` has passed. All three are
 * instants, so the answer does not depend on the visitor's time zone.
 */
export function countdownState(
  now: number,
  start: string,
  end: string,
): CountdownState {
  const startMs = new Date(start).getTime();
  const endMs = new Date(end).getTime();
  if (now >= endMs) return { phase: "after" };
  if (now >= startMs) return { phase: "during" };
  const total = Math.floor((startMs - now) / 1000);
  return {
    phase: "before",
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
