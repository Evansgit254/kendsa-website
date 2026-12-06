import { FileText, Mail, Megaphone } from "lucide-react";
import { SearchForm } from "@/components/layout/search-form";
import { Button, ButtonLink, TextLink } from "@/components/ui/button";
import { Card, CardNumber, LinkCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { IconTile } from "@/components/ui/icon-tile";
import { HolderPortrait, OfficeHolder } from "@/components/ui/office-holder";
import { Pagination } from "@/components/ui/pagination";
import { PhotoGrid } from "@/components/ui/photo-grid";
import { Prose } from "@/components/ui/prose";
import { Skeleton } from "@/components/ui/skeleton";
import { StateActions, StateCard } from "@/components/ui/state-card";

const swatches = [
  { token: "--color-bg", role: "Page background", fill: "bg-bg" },
  {
    token: "--color-surface",
    role: "Tinted panels and cards",
    fill: "bg-surface",
  },
  { token: "--color-text", role: "Body text and headings", fill: "bg-text" },
  {
    token: "--color-text-muted",
    role: "Secondary text",
    fill: "bg-text-muted",
  },
  {
    token: "--color-border",
    role: "Card and divider lines",
    fill: "bg-border",
  },
  { token: "--color-primary", role: "Buttons and links", fill: "bg-primary" },
  {
    token: "--color-on-primary",
    role: "Text on primary",
    fill: "bg-on-primary",
  },
  {
    token: "--color-accent",
    role: "The highlight strip, chips and lines",
    fill: "bg-accent",
  },
  {
    token: "--color-on-accent",
    role: "Text on the accent",
    fill: "bg-on-accent",
  },
  {
    token: "--color-footer-bg",
    role: "Footer",
    fill: "bg-footer-bg",
  },
  {
    token: "--color-footer-text",
    role: "Footer text and links",
    fill: "bg-footer-text",
  },
  {
    token: "--color-brand",
    role: "Hero, page header and closing band",
    fill: "bg-brand",
  },
  {
    token: "--color-brand-deep",
    role: "Top bar",
    fill: "bg-brand-deep",
  },
  {
    token: "--color-on-brand",
    role: "Headings and buttons on the brand green",
    fill: "bg-on-brand",
  },
  {
    token: "--color-on-brand-muted",
    role: "Running text on the brand green",
    fill: "bg-on-brand-muted",
  },
];

// Plain shapes stand in for photos here. They are decoration, so they have
// no description.
const samplePhotos = ["hero", "band", "values", "map"].map((name) => ({
  id: `/placeholders/${name}.svg`,
  alt: "",
}));

const sampleMarkdown = `A paragraph of body text with a [link](/styleguide), some **bold** and some *italics*.

## A heading in running text

- A list item
- Another list item

> A quotation, as used for the conference theme.

| Column | Another column |
| - | - |
| A cell | Another cell |
`;

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-border py-8">
      <h3 className="text-sm font-semibold tracking-wide text-text-muted uppercase">
        {title}
      </h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}

/**
 * Every part of the design system, once. The style guide page shows this
 * twice: in the light theme and in the dark theme. `id` keeps the two copies'
 * form fields apart.
 */
export function Specimens({ id }: { id: string }) {
  return (
    <div className="bg-bg text-text">
      <Block title="Colour tokens">
        <ul className="grid gap-3 sm:grid-cols-2">
          {swatches.map((swatch) => (
            <li key={swatch.token} className="flex items-center gap-3">
              <span
                className={`size-12 shrink-0 rounded-xl border border-text-muted ${swatch.fill}`}
              />
              <span className="text-sm">
                <code className="font-semibold">{swatch.token}</code>
                <span className="block text-text-muted">{swatch.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Type scale">
        <div className="space-y-4">
          <p className="text-display">Display heading</p>
          <p className="text-h1">Heading one</p>
          <p className="text-h2">Heading two</p>
          <p className="text-h3">Heading three</p>
          <p>
            Body text at 1rem with a line height of 1.6. It is set in Inter at
            weight 400, with 600 for emphasis. Headings are set in Plus Jakarta
            Sans at weights 700 and 800.
          </p>
          <p className="text-sm text-text-muted">
            Small, secondary text at 0.875rem.
          </p>
          <p className="text-nav">Navigation item</p>
          <p className="text-label">Small label</p>
        </div>
      </Block>

      <Block title="Buttons and links">
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="/styleguide">Primary</ButtonLink>
          <ButtonLink href="/styleguide" variant="secondary">
            Secondary
          </ButtonLink>
          <Button disabled>Disabled</Button>
          <TextLink href="/styleguide">Text link</TextLink>
        </div>
        <div className="mt-5 flex flex-wrap gap-4">
          <div className="on-dark rounded-2xl bg-footer-bg p-5">
            <ButtonLink href="/styleguide" variant="onDark">
              On the footer
            </ButtonLink>
          </div>
          <div className="on-brand flex flex-wrap gap-3 rounded-2xl bg-brand p-5">
            <ButtonLink href="/styleguide" variant="onBrand">
              On the brand green
            </ButtonLink>
            <ButtonLink href="/styleguide" variant="onBrandGhost">
              Quiet
            </ButtonLink>
          </div>
          <div className="on-accent rounded-2xl bg-accent p-5">
            <ButtonLink href="/styleguide" variant="onAccent">
              On the accent
            </ButtonLink>
          </div>
        </div>
      </Block>

      <Block title="Cards and chip">
        <ul className="grid gap-4 sm:grid-cols-2">
          <li>
            <Card className="h-full">
              <Chip>Latest</Chip>
              <p className="mt-3 text-h3">A card</p>
              <p className="mt-2 text-text-muted">
                Surface background, a thin border and rounded corners.
              </p>
            </Card>
          </li>
          <li>
            <LinkCard href="/styleguide">
              <CardNumber value={1} />
              <p className="mt-4 text-h3">A numbered card</p>
              <p className="mt-2 text-text-muted">
                The whole card is a link and lifts slightly on hover.
              </p>
            </LinkCard>
          </li>
        </ul>
      </Block>

      <Block title="Labels and icon tiles">
        <div className="flex flex-wrap items-center gap-3">
          <Chip>Latest</Chip>
          <Chip tone="tint">Category</Chip>
          <Chip tone="filled">Category on the lead card</Chip>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <IconTile icon={FileText} size="sm" />
          <IconTile icon={Mail} />
          <IconTile icon={Megaphone} size="lg" />
        </div>
      </Block>

      <Block title="Nothing to show">
        <div className="rounded-2xl bg-surface p-4 sm:p-8">
          <StateCard
            icon={Megaphone}
            title="A list with nothing in it yet"
            titleAs="h3"
            text="One or two plain sentences say why, and what to do next."
          >
            <StateActions>
              <li>
                <ButtonLink href="/styleguide" variant="secondary">
                  A way on
                </ButtonLink>
              </li>
            </StateActions>
          </StateCard>
        </div>
      </Block>

      <Block title="Photo grid">
        <PhotoGrid photos={samplePhotos} />
      </Block>

      <Block title="Office holder">
        <Card className="max-w-md">
          <HolderPortrait
            image={{ id: "/placeholders/values.svg", alt: "" }}
            className="mb-5"
          />
          <h3 className="text-h3">Name of the office</h3>
          <p className="mt-2 text-text-muted">What the office does.</p>
          <OfficeHolder
            className="mt-6"
            holder={{
              name: "Name of the person",
              note: "A line about the person",
              bio: sampleMarkdown,
            }}
          />
        </Card>
      </Block>

      <Block title="On its way">
        <div className="max-w-sm">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
        </div>
      </Block>

      <Block title="Page header">
        <div className="overflow-hidden rounded-2xl border border-border">
          <PageHeaderSample />
        </div>
      </Block>

      <Block title="Pagination">
        <Pagination current={5} total={12} hrefFor={() => "/styleguide"} />
      </Block>

      <Block title="Search field">
        <div className="max-w-sm">
          <SearchForm id={`styleguide-search-${id}`} />
        </div>
      </Block>

      <Block title="Prose">
        <Prose markdown={sampleMarkdown} />
      </Block>
    </div>
  );
}

/** The page header, with a paragraph in place of the H1 the real one has. */
function PageHeaderSample() {
  return (
    <div className="bg-brand p-6 text-on-brand">
      <p className="text-sm text-on-brand-muted">Home › Section › This page</p>
      <p className="mt-4 text-h1">Page title</p>
      <p className="mt-3 max-w-2xl text-lg text-on-brand-muted">
        An optional one-line introduction.
      </p>
    </div>
  );
}
