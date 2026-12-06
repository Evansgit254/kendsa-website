import { ChevronDown } from "lucide-react";
import type { AboutHolder } from "@/content/types";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { Prose } from "./prose";
import { SiteImage } from "./site-image";

/**
 * Put this on the grid item that holds an office holder. While a biography is
 * open its card takes the whole row, so the text has room to be read.
 */
export const widensWhenBiographyOpen = "has-[details[open]]:col-span-full";

type Props = {
  holder: AboutHolder;
  className?: string;
};

/**
 * The person who holds an office, as Stitch drew it: a portrait if there is
 * one, the name, a line under it, and the biography behind "Read biography".
 * The biography opens in place, with no script: there is no profile page and
 * no pop-up. It sits under a rule at the foot of its card.
 */
export function OfficeHolder({ holder, className }: Props) {
  const note = holder.note?.trim();
  const bio = holder.bio?.trim();

  return (
    <div className={cx("border-t border-border pt-5", className)}>
      <div className="flex items-center gap-4">
        {holder.image && (
          <SiteImage
            image={holder.image}
            width={160}
            height={160}
            sizes="64px"
            className="size-16 shrink-0 rounded-xl object-cover"
          />
        )}
        <div className="min-w-0">
          <p className="font-display text-lg leading-snug font-bold break-words">
            {holder.name}
          </p>
          {note && <p className="mt-0.5 text-sm text-text-muted">{note}</p>}
        </div>
      </div>

      {bio && (
        <details className="group mt-4">
          {/* A bar to press on a phone, and a plain link from 768px. */}
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-1.5 rounded-lg bg-bg px-4 font-semibold text-primary select-none md:inline-flex md:justify-start md:bg-transparent md:px-0 [&::-webkit-details-marker]:hidden">
            <span>
              {ui.readBiography}
              <span className="sr-only">: {holder.name}</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <Prose
            markdown={bio}
            className="mt-4 max-w-2xl border-t border-border pt-5"
          />
        </details>
      )}
    </div>
  );
}
