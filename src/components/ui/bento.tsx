import type { ReactNode } from "react";
import { clsx } from "clsx";

/** Adapted from the supplied bento reference, with accessible scroll reveals. */
export function BentoCard({ eyebrow, title, description, graphic, children, className }: {
  eyebrow: ReactNode; title: ReactNode; description: ReactNode; graphic: ReactNode; children?: ReactNode; className?: string;
}) {
  return <article className={clsx("why-bento-card", className)}>
    <div className="why-bento-graphic">{graphic}</div>
    <div className="why-bento-copy"><span className="why-eyebrow">{eyebrow}</span><h3>{title}</h3><p>{description}</p>{children}</div>
  </article>;
}
