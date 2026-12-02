import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-16 sm:py-20", className)}
    >
      <Container>
        <Reveal className="mb-10 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
          )}
          <h2
            id={headingId}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg text-fg-muted">{intro}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
