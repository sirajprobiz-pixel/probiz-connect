import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

export type WhySolution = { name: string; title: string; copy: string; icon: LucideIcon; points: string[]; href: string };

export function WhySolutionCard({ solution, index }: { solution: WhySolution; index: number }) {
  const Icon = solution.icon;
  return <article className="why-solution-card" style={{ "--card-delay": `${(index % 2) * 65}ms` } as CSSProperties}>
    <div className="why-solution-top"><span className="why-solution-icon"><Icon size={23} strokeWidth={1.5} aria-hidden="true" /></span><span>0{index + 1}</span></div>
    <div className="why-card-rule" />
    <span className="why-solution-name">{solution.name}</span><h3>{solution.title}</h3><p>{solution.copy}</p>
    <ul>{solution.points.map(point => <li key={point}><Check size={14} strokeWidth={1.7} aria-hidden="true" />{point}</li>)}</ul>
    <Link className="why-card-link" to={solution.href}>Explore {solution.name}<ArrowUpRight size={17} aria-hidden="true" /></Link>
  </article>;
}
