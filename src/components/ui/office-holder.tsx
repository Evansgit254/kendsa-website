import { ChevronDown } from "lucide-react";
import type { AboutHolder, Img } from "@/content/types";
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
 * An office holder's portrait, for the top of their role's card, as Stitch
 * drew it. Every portrait is the same square, cut around the face. The tint
 * behind it shows through a portrait with no background of its own. It never
 * grows past 320px, so it stays a portrait when its card takes the whole row.
 */
export function HolderPortrait({
  image,
  className,
}: {
  image: Img;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "aspect-square w-full max-w-80 overflow-hidden rounded-xl bg-primary/10",
        className,
      )}
    >
      <SiteImage
        image={image}
        width={640}
        height={640}
        sizes="(min-width: 768px) 320px, 90vw"
        className="size-full object-cover"
      />
    </div>
  );
}

/**
 * The person who holds an office, as Stitch drew it: the name, a line under
 * it, and the biography behind "Read biography". The biography opens in
 * place, with no script: there is no profile page and no pop-up. It sits
 * under a rule at the foot of its card. The portrait is separate, at the top
 * of the card: see HolderPortrait.
 */
export function OfficeHolder({ holder, className }: Props) {
  const note = holder.note?.trim();
  const bio = holder.bio?.trim();

  return (
    <div className={cx("border-t border-border pt-5", className)}>
      <p className="font-display text-lg leading-snug font-bold break-words">
        {holder.name}
      </p>
      {note && <p className="mt-1 text-sm text-text-muted">{note}</p>}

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
