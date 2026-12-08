import type { ReactNode } from "react";

interface CardProps {
  title: string;
  children: ReactNode;
}

export default function Card({ title, children }: CardProps) {
  return (
    <div className="rounded-2xl border border-black/10 p-6">
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-foreground/70">{children}</p>
    </div>
  );
}
