import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asset } from "./data";
import type { SolutionContent } from "./solution-content";
import { Link } from "react-router-dom";
import { BarChart3, ShoppingCart, Package, Users } from "lucide-react";
import b2b from "../assets/b2b.png";
import "./sales-connect-hero.css";

const icons = [BarChart3, ShoppingCart, Package, Users];
export function SolutionHero({ slug, name, tag, image, content }: { slug: string; name: string; tag: string; image: string; content: SolutionContent }) {
  const hero = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(false);
    const element = hero.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [slug]);
  return <section className={`ac-hero sales-connect-hero solution-hero${visible ? " kpis-visible" : ""}`} aria-labelledby={`${slug}-title`}>
    <div className="ac-hero-copy"><span className="ac-kicker">{tag}</span><h1 id={`${slug}-title`} tabIndex={-1}>{name}</h1><div className="ac-hero-bottom"><p>{content.hero}</p></div><Link className="sales-hero-demo" to={`/book-a-demo?program=${slug}`}>Book a Demo</Link></div>
    <div className="ac-hero-art"><img src={slug === "sales-connect" ? b2b : asset(image)} alt={`${name} business workflow illustration`} fetchPriority="high" decoding="async" /></div>
    <div ref={hero} className="sales-hero-kpis"><h2>{content.kpiTitle}</h2><dl>{content.kpis.map(({label,description},index)=>{const Icon=icons[index];return <div className="sales-hero-kpi" key={label} style={{"--kpi-delay":`${index*90}ms`} as CSSProperties}><Icon size={24} strokeWidth={1.6} aria-hidden="true"/><dt>{label}</dt><dd>{description}</dd><span className="solution-kpi-accent" aria-hidden="true"/></div>;})}</dl></div>
  </section>;
}
