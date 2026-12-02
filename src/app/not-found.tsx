import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-4 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">404</p>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-fg-muted">That page doesn&apos;t exist.</p>
      <LinkButton href="/">Back home</LinkButton>
    </Container>
  );
}
