import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { cx } from "@/lib/cx";
import { Container } from "./container";

type Props = {
  title: string;
  intro?: string;
  /** The trail after Home. The last entry is the page itself. */
  crumbs: Crumb[];
  /**
   * For a page whose text sits in one narrow, centred column, such as a
   * notice: the header lines up with that column and its title is smaller.
   */
  narrow?: boolean;
};

/**
 * What every inner page opens with: breadcrumbs, the H1 and an optional line,
 * on the deep green brand surface that the floating header sits over.
 */
export function PageHeader({ title, intro, crumbs, narrow = false }: Props) {
  return (
    <div className="on-brand bg-brand text-on-brand">
      <Container className="pt-6 pb-10 lg:pt-8 lg:pb-14">
        <div className={cx(narrow && "mx-auto max-w-4xl")}>
          <Breadcrumbs items={crumbs} />
          <h1 className={cx("mt-4 max-w-4xl", narrow ? "text-h2" : "text-h1")}>
            {title}
          </h1>
          {intro && (
            <p className="mt-3 max-w-2xl text-lg text-on-brand-muted">
              {intro}
            </p>
          )}
        </div>
      </Container>
    </div>
  );
}
