import { ChevronDown } from "lucide-react";
import type { Img } from "@/content/types";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { SiteImage } from "./site-image";

/** The most photos the laid-out set shows. Any more wait under "More photos". */
export const PHOTO_GRID_MAX = 4;

type Tile = {
  /** The shape the photo is cut to, as a width and a height to ask for. */
  width: number;
  height: number;
  /** How wide the tile is on screen, for picking a file size. */
  sizes: string;
  /** The tile's shape and its place in the grid, on a phone and from 768px. */
  place: string;
};

type Shape = Omit<Tile, "place">;

const large: Shape = {
  width: 1200,
  height: 800,
  sizes: "(min-width: 1280px) 640px, (min-width: 768px) 55vw, 100vw",
};
const wide: Shape = {
  width: 800,
  height: 450,
  sizes: "(min-width: 1280px) 448px, (min-width: 768px) 40vw, 100vw",
};
const small: Shape = {
  width: 480,
  height: 360,
  sizes: "(min-width: 1280px) 216px, (min-width: 768px) 20vw, 50vw",
};
const half: Shape = {
  width: 900,
  height: 600,
  sizes: "(min-width: 1280px) 544px, 50vw",
};

// One layout for each number of photos, as Stitch drew the set of four: the
// first photo is large on the left, and the rest sit in a column beside it.
// From 768px the grid has 24 columns, so that the column of 10 beside the
// large photo can be halved. The large photo has no shape of its own there:
// it is as tall as the column beside it.
const layouts: Record<number, { grid: string; tiles: Tile[] }> = {
  1: {
    grid: "max-w-3xl grid-cols-1",
    tiles: [
      {
        width: 1200,
        height: 675,
        sizes: "(min-width: 768px) 768px, 100vw",
        place: "aspect-video",
      },
    ],
  },
  2: {
    grid: "grid-cols-2",
    tiles: [
      { ...half, place: "aspect-[3/2]" },
      { ...half, place: "aspect-[3/2]" },
    ],
  },
  3: {
    grid: "grid-cols-2 md:grid-cols-24",
    tiles: [
      {
        ...large,
        place:
          "col-span-2 aspect-[3/2] md:col-span-14 md:row-span-2 md:aspect-auto",
      },
      { ...wide, place: "aspect-[4/3] md:col-span-10 md:aspect-video" },
      { ...wide, place: "aspect-[4/3] md:col-span-10 md:aspect-video" },
    ],
  },
  4: {
    grid: "grid-cols-2 md:grid-cols-24",
    tiles: [
      {
        ...large,
        place:
          "col-span-2 aspect-[3/2] md:col-span-14 md:row-span-2 md:aspect-auto",
      },
      { ...wide, place: "col-span-2 aspect-video md:col-span-10" },
      { ...small, place: "aspect-[4/3] md:col-span-5" },
      { ...small, place: "aspect-[4/3] md:col-span-5" },
    ],
  },
};

type Props = {
  /** The photos. The first four are laid out as a set; any more are under a button. */
  photos: Img[];
  /** What the photos are of, so that a screen reader can tell one "More photos" from another. */
  title?: string;
  className?: string;
};

/**
 * A small set of photos, laid out so that they fill one tidy block: the first
 * is the largest and the rest sit beside or under it. Cloudinary cuts each
 * photo to the shape of its tile, around what matters in the picture. With no
 * photos it shows nothing.
 */
export function PhotoGrid({ photos, title, className }: Props) {
  const shown = photos.slice(0, PHOTO_GRID_MAX);
  const more = photos.slice(PHOTO_GRID_MAX);
  if (shown.length === 0) return null;
  const layout = layouts[shown.length];

  return (
    <div className={className}>
      <ul className={cx("grid gap-3 md:gap-4", layout.grid)}>
        {shown.map((photo, index) => {
          const tile = layout.tiles[index];
          return (
            <li
              key={photo.id}
              className={cx(
                "relative overflow-hidden rounded-xl bg-surface",
                tile.place,
              )}
            >
              {/* The photo fills its tile and adds no height of its own. */}
              <SiteImage
                image={photo}
                width={tile.width}
                height={tile.height}
                sizes={tile.sizes}
                className="absolute inset-0 size-full object-cover"
              />
            </li>
          );
        })}
      </ul>
      {/* Photos after the fourth wait behind a button, so that one event with
          many photos does not stretch the timeline. Each is shown in a tile
          of the same shape, cut around what matters in it. */}
      {more.length > 0 && (
        <details className="group mt-3 md:mt-4">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-primary select-none [&::-webkit-details-marker]:hidden">
            <span>
              {ui.morePhotos} ({more.length})
              {title && <span className="sr-only">: {title}</span>}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {more.map((photo) => (
              <li
                key={photo.id}
                className="relative aspect-[3/2] overflow-hidden rounded-xl bg-surface"
              >
                <SiteImage
                  image={photo}
                  width={600}
                  height={400}
                  sizes="(min-width: 1280px) 260px, (min-width: 768px) 22vw, 50vw"
                  className="absolute inset-0 size-full object-cover"
                />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
