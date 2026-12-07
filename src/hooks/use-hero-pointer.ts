import { useEffect, type RefObject } from "react";

/** Coalesce mouse input into one frame; there is no idle animation loop. */
export function useHeroPointer(ref: RefObject<HTMLDivElement>) {
  useEffect(() => {
    const host = ref.current;
    const tilt = host?.querySelector<HTMLElement>(".probiz-syntra-tilt");
    const light = host?.querySelector<HTMLElement>(".probiz-syntra-light");
    const cursor = host?.querySelector<HTMLElement>(".probiz-syntra-cursor");
    if (!host || !tilt || !light || !cursor) return;
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let clientX = 0;
    let clientY = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      host.removeAttribute("data-pointer-active");
      tilt.style.removeProperty("transform");
    };
    const draw = () => {
      frame = 0;
      if (!allowed.matches || document.hidden) return;
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(bounds.width, clientX - bounds.left));
      const y = Math.max(0, Math.min(bounds.height, clientY - bounds.top));
      const nx = x / bounds.width - .5;
      const ny = y / bounds.height - .5;
      tilt.style.transform = `perspective(1000px) rotateX(${-ny * 4}deg) rotateY(${nx * 5}deg)`;
      light.style.transform = `translate3d(${x - 110}px,${y - 110}px,0)`;
      cursor.style.transform = `translate3d(${x - 14}px,${y - 14}px,0)`;
      host.setAttribute("data-pointer-active", "true");
    };
    const move = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== "mouse" || document.hidden) return;
      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", reset);
    host.addEventListener("pointercancel", reset);
    allowed.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", reset);
      host.removeEventListener("pointercancel", reset);
      allowed.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [ref]);
}
