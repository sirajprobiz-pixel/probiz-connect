// A masked entrance on scroll, repeated when a solution is selected.
const trust = document.querySelector<HTMLElement>("#trust");
const visual = document.querySelector<HTMLElement>("#trust .trust-showcase");
const picture = document.querySelector<HTMLImageElement>("#coach-img");
const caption = document.querySelector<HTMLElement>("#trust .coach-caption");
if (trust && visual && picture && caption) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const animations = new Set<Animation>();
  const animate = (element: HTMLElement, frames: Keyframe[], duration: number, delay = 0) => {
    const animation = element.animate(frames, { duration, delay, easing:"cubic-bezier(.22,1,.36,1)", fill:"backwards" });
    animations.add(animation);
    animation.finished.catch(() => {}).finally(() => animations.delete(animation));
  };
  const revealPicture = () => {
    animations.forEach(animation => animation.cancel());
    animations.clear();
    if (motion.matches) return;
    animate(picture, [
      { clipPath:"inset(0 100% 0 0 round 16px)", scale:"1.045" },
      { clipPath:"inset(0 0% 0 0 round 16px)", scale:"1" },
    ], 850);
    animate(caption, [{ opacity:0, translate:"0 10px" }, { opacity:1, translate:"0 0" }], 500, 140);
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (motion.matches) return;
    animate(visual, [
      { clipPath:"inset(12% 0 88% 0 round 24px)", opacity:.5 },
      { clipPath:"inset(0% 0 0% 0 round 24px)", opacity:1 },
    ], 1000);
  }, { threshold:.2 });
  observer.observe(visual);
  document.addEventListener("probiz:trust-change", revealPicture);
  motion.addEventListener("change", () => {
    if (motion.matches) animations.forEach(animation => animation.cancel());
  });
}
