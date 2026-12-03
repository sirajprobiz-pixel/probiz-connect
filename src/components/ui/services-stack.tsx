import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import "./services-stack.css";

export type Service = {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  capabilities: string[];
  image: string;
  alt: string;
  href: string;
};
export type ServicesStackProps = {
  services: Service[];
  eyebrow?: string;
  className?: string;
};

// Adapted from the supplied ServicesStack: retain the sticky panels and
// cross-fades, using the site's own solution artwork and business content.
export function ServicesStack({ services, eyebrow = "Built around your business", className }: ServicesStackProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = [...el.querySelectorAll<HTMLElement>("[data-service-panel]")];
    const cards = panels.map(panel => panel.querySelector<HTMLElement>("[data-service-card]")!);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let visible = false;
    let disposed = false;
    const update = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      const vh = innerHeight;
      const positions = panels.map(panel => panel.getBoundingClientRect().top);
      let index = 0;
      positions.forEach((top, i) => {
        if (top <= vh * 0.5) index = i;
      });
      // Read panel positions first, then write styles together.
      cards.forEach((card, i) => {
        const covered = motion.matches || !panels[i + 1] ? 0 : Math.min(1, Math.max(0, 1 - positions[i + 1] / vh));
        card.style.opacity = String(Math.max(0, 1 - covered * 1.4));
        card.style.transform = motion.matches ? "none" : `translate3d(0,${-covered * 40}px,0) scale(${1 - covered * 0.06})`;
      });
      setActive(index);
    };
    const schedule = () => {
      if (!disposed && !raf && visible && !document.hidden) raf = requestAnimationFrame(update);
    };
    const fit = () => {
      const tops = panels.map(panel => Math.min(0, innerHeight - panel.offsetHeight));
      panels.forEach((panel, i) => panel.style.top = motion.matches ? "auto" : `${tops[i]}px`);
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
    observer.observe(el);
    const resize = new ResizeObserver(fit);
    panels.forEach(panel => resize.observe(panel));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", fit);
    window.addEventListener("baseline:navigate", fit);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", fit);
    document.fonts.ready.then(() => { if (!disposed) fit(); });
    fit();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", fit);
      window.removeEventListener("baseline:navigate", fit);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", fit);
    };
  }, [services.length]);

  return <section ref={root} className={cn("services-stack", className)} aria-label="Probiz Connect solutions">
    {services.map(service => <div key={service.id} className="services-stack-panel" data-service-panel>
      <div className="services-stack-card-wrap" data-service-card>
        <span className="services-stack-mobile-eyebrow">{eyebrow}</span>
        <article className="services-stack-card">
          <div className="services-stack-art"><img src={service.image} alt={service.alt} width="640" height="400" loading="lazy" decoding="async" /></div>
          <div className="services-stack-copy"><span>{service.subtitle}</span><h3>{service.title}</h3><p>{service.text}</p><ul aria-label={`${service.title} capabilities`}>{service.capabilities.map(point => <li key={point}>{point}</li>)}</ul><a href={service.href}>Explore {service.title}</a></div>
        </article>
      </div>
    </div>)}
    <div className="services-stack-background" aria-hidden="true"><div className="services-stack-backdrop"><div className="services-stack-titles"><span>{eyebrow}</span><div>{services.map((service, i) => <span key={service.id} className={i === active ? "is-active" : ""}>{service.title}</span>)}</div></div></div></div>
  </section>;
}
export default ServicesStack;
