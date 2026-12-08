import type { ReactNode } from "react";

interface SectionProps {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ title, eyebrow, children, className }: SectionProps) {
  return (
    <section className={`mx-auto max-w-5xl px-6 py-16 ${className ?? ""}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/50">
          {eyebrow}
        </p>
      )}
      {title && <h2 className="mb-8 text-3xl font-semibold tracking-tight">{title}</h2>}
      {children}
    </section>
  );
}
