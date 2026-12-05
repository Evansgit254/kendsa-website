import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { Container } from "./container";

type Props = {
  title: string;
  intro?: string;
  /** The trail after Home. The last entry is the page itself. */
  crumbs: Crumb[];
};

/**
 * What every inner page opens with: breadcrumbs, the H1 and an optional line,
 * on the deep green brand surface that the floating header sits over.
 */
export function PageHeader({ title, intro, crumbs }: Props) {
  return (
    <div className="on-brand bg-brand text-on-brand">
      <Container className="pt-6 pb-10 lg:pt-8 lg:pb-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 max-w-4xl text-h1">{title}</h1>
        {intro && (
          <p className="mt-3 max-w-2xl text-lg text-on-brand-muted">{intro}</p>
        )}
      </Container>
    </div>
  );
}
