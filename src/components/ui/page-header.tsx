import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { Container } from "./container";

type Props = {
  title: string;
  intro?: string;
  /** The trail after Home. The last entry is the page itself. */
  crumbs: Crumb[];
};

/** What every inner page opens with: breadcrumbs, the H1 and an optional line. */
export function PageHeader({ title, intro, crumbs }: Props) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-8 lg:py-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 text-h1">{title}</h1>
        {intro && (
          <p className="mt-3 max-w-2xl text-lg text-text-muted">{intro}</p>
        )}
      </Container>
    </div>
  );
}
