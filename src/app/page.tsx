import { Container } from "@/components/ui/container";
import { site } from "@/content/site";

// The home page sections are built in Phase 3. Until then this holds the H1.
export default function HomePage() {
  return (
    <Container className="py-12 lg:py-20">
      <h1 className="text-h1">{site.name}</h1>
    </Container>
  );
}
