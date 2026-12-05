import { ui } from "@/content/ui";

/** The first thing the Tab key reaches: a jump past the header to the page. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-full bg-primary px-5 py-3 font-semibold text-on-primary focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
    >
      {ui.skipToContent}
    </a>
  );
}
