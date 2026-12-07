import { useEffect, type RefObject } from "react";

/** A single observer starts finite CSS transitions, then releases each element. */
export function useWhyScroll(root: RefObject<HTMLDivElement>) {
  useEffect(() => {
    const scope = root.current;
    if (!scope || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    scope.classList.add("why-reveal-ready");
    scope.querySelectorAll(".why-kpis article, .why-solution-card").forEach(item => observer.observe(item));
    const stop = () => {
      if (!motion.matches) return;
      observer.disconnect();
      scope.classList.remove("why-reveal-ready");
    };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
      scope.classList.remove("why-reveal-ready");
    };
  }, [root]);
}
