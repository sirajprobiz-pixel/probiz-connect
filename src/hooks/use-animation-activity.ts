import { useEffect, useState, type RefObject } from "react";

/** Keep ambient motion active only while its scene can actually be seen. */
export function useAnimationActivity<T extends Element>(ref: RefObject<T>, rootMargin = "80px") {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setActive(visible && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [ref, rootMargin]);
  return active;
}
