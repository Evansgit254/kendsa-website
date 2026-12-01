import { SiteShell } from "@/components/layout/site-shell";

// Every public page sits inside the site's header and footer.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
