import { FileText } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ui } from "@/content/ui";
import { getContent, getDownloadsByCategory } from "@/lib/data";
import { fileDetails } from "@/lib/format";
import { innerPageMetadata } from "@/lib/page-metadata";

export const generateMetadata = () =>
  innerPageMetadata("downloads", "/downloads");

// One section per category that has published documents (spec section 6.5).
// Each document is a link showing its title, with its file type and size when
// they are known.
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
      <div className="bg-surface">
        <Container className="py-10 lg:py-16">
          {groups.length === 0 && (
            <p className="text-lg text-text-muted">{ui.noDownloads}</p>
          )}

          {/* With more than four categories, a jump list of their names. */}
          {groups.length > 4 && (
            <nav
              aria-label={ui.categories}
              className="mb-6 max-w-4xl rounded-2xl border border-border bg-bg p-5 shadow-card lg:px-8"
            >
              <p className="text-label text-text-muted">{ui.categories}</p>
              <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
                {groups.map((group) => (
                  <li key={group.id}>
                    <AppLink
                      href={`#category-${group.id}`}
                      className="flex min-h-11 items-center font-medium underline-offset-4 hover:text-primary hover:underline"
                    >
                      {group.name}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="max-w-4xl space-y-4 lg:space-y-6">
            {groups.map((group) => (
              <section
                key={group.id}
                id={`category-${group.id}`}
                aria-labelledby={`category-${group.id}-title`}
                className="rounded-3xl border border-border bg-bg p-6 shadow-card lg:p-8"
              >
                <h2 id={`category-${group.id}-title`} className="text-h3">
                  {group.name}
                </h2>
                <ul className="mt-3 divide-y divide-border">
                  {group.files.map((file) => {
                    const details = fileDetails(file.fileType, file.fileSizeKb);
                    return (
                      <li key={file.id}>
                        <AppLink
                          href={file.url}
                          newTab
                          className="group flex min-h-11 items-start gap-3 py-3"
                        >
                          <FileText
                            aria-hidden="true"
                            className="mt-0.5 size-5 shrink-0 text-text-muted"
                          />
                          <span>
                            <span className="font-semibold text-primary underline-offset-4 group-hover:underline">
                              {file.title}
                            </span>
                            {details && (
                              <span className="text-text-muted">
                                {" "}
                                ({details})
                              </span>
                            )}
                          </span>
                        </AppLink>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
