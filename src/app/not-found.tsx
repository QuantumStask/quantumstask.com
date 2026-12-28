import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="flex min-h-[70svh] flex-col items-start justify-center gap-8 py-section">
      <p className="font-mono text-muted">404</p>
      <h1 className="max-w-225 text-closing font-semibold text-balance">Page not found.</h1>
      <p className="max-w-105 text-lead text-pretty text-muted">
        This address does not lead anywhere. It may have moved, or it never existed.
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/#products" variant="secondary">
          See the products
        </ButtonLink>
      </div>
    </Container>
  );
}
