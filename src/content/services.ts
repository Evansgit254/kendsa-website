import type { Service } from "./types";

// The client has not supplied its services yet. These eight entries stand in so
// that the home grid and the Services page can be laid out and reviewed. Replace
// the whole list with the client's own services, in the order it wants them.
export const services: Service[] = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  slug: `service-${n}`,
  title: `[[TODO: title of service ${n}]]`,
  summary: `[[TODO: one-line summary of service ${n}]]`,
  description: `[[TODO: description of service ${n}, one or two paragraphs]]`,
}));
