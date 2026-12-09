import type { ReactNode } from "react";

interface SectionProps {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ title, eyebrow, children, className }: SectionProps) {
  return (
    <section className={`mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16 ${className ?? ""}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="mb-6 text-2xl font-semibold tracking-tight sm:mb-8 sm:text-3xl">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
