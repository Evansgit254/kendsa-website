import { ArrowRight, Download, FileText } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { PageHeader } from "@/components/ui/page-header";
import { StateActions, StateCard } from "@/components/ui/state-card";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { getContent, getDownloadsByCategory } from "@/lib/data";
import { fileDetails } from "@/lib/format";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () =>
  innerPageMetadata("downloads", "/downloads");

// One section per category that has published documents (spec section 6.5).
// Each document is a card that is one link, showing its title, with its file
// type and size when they are known.
//
// The layout follows the design made in Google Stitch: the sections are tinted
// and white in turn, with white cards on the tint and tinted cards on white.
export default async function DownloadsPage() {
  const [{ pages }, groups] = await Promise.all([
    getContent(),
    getDownloadsByCategory(),
  ]);
  const page = pages.downloads;

  return (
    <>
      <PageHeader
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: page.title, href: "/downloads" }]}
      />

      {groups.length === 0 && (
        <div className="flex-1 bg-surface">
          <Container className="py-12 lg:py-20">
            <StateCard
              icon={FileText}
              title={ui.noDownloads}
              text={ui.noDownloadsHelp}
            >
              <StateActions>
                <li>
                  <ButtonLink href="/news" variant="secondary">
                    {pages.news.title}
                  </ButtonLink>
                </li>
                <li>
                  <ButtonLink href="/contact" variant="secondary">
                    {pages.contact.title}
                  </ButtonLink>
                </li>
              </StateActions>
            </StateCard>
          </Container>
        </div>
      )}

      {/* With more than four categories, a jump list of their names. */}
      {groups.length > 4 && (
        <Container className="py-8 lg:py-10">
          <nav aria-label={ui.categories}>
            <p className="text-h3">{ui.categories}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {groups.map((group) => (
                <li key={group.id}>
                  <AppLink
                    href={`#category-${group.id}`}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl bg-surface px-4 py-2 text-sm font-semibold hover:text-primary"
                  >
                    {group.name}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary"
                    />
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      )}

      {groups.map((group, index) => {
        const tinted = index % 2 === 0;

        return (
          <section
            key={group.id}
            id={`category-${group.id}`}
            aria-labelledby={`category-${group.id}-title`}
            className={cx("py-10 lg:py-14", tinted && "bg-surface")}
          >
            <Container>
              <h2
                id={`category-${group.id}-title`}
                className="text-h3 lg:text-[1.75rem]"
              >
                {group.name}
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {group.files.map((file) => {
                  const details = fileDetails(file.fileType, file.fileSizeKb);
                  return (
                    <li key={file.id}>
                      <AppLink
                        href={file.url}
                        newTab
                        className={cx(
                          "group flex h-full items-start gap-4 rounded-2xl border border-border p-5 shadow-card transition hover:border-primary hover:shadow-float",
                          tinted ? "bg-bg" : "bg-surface",
                        )}
                      >
                        <IconTile
                          icon={FileText}
                          size="sm"
                          tone={tinted ? "tint" : "plain"}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="font-display leading-snug font-bold underline-offset-4 group-hover:underline">
                            {file.title}
                          </span>{" "}
                          {details && (
                            <span className="mt-1 block text-xs text-text-muted">
                              ({details})
                            </span>
                          )}
                        </span>
                        <Download
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-text-muted"
                        />
                      </AppLink>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </section>
        );
      })}
    </>
  );
}
