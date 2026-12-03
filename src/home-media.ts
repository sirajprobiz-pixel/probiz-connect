// Play decorative hero media only while the homepage is visible.
const video = document.querySelector<HTMLVideoElement>("#hero-background-video");
const hero = document.querySelector<HTMLElement>("#hero");
if (video && hero) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true;
  let failed = false;
  video.muted = true;
  const sync = () => {
    if (failed || motion.matches || !visible || document.hidden || location.pathname !== "/") {
      video.pause();
    } else {
      video.play().catch(() => {
        // Keep the poster visible when autoplay is blocked.
      });
    }
  };
  video.addEventListener("playing", () => video.classList.add("is-ready"));
  const showFallback = () => {
    failed = true;
    video.pause();
    video.classList.remove("is-ready");
  };
  video.addEventListener("error", showFallback);
  video.querySelector("source")?.addEventListener("error", showFallback);
  motion.addEventListener("change", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold: 0 }).observe(hero);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("baseline:navigate", sync);
  sync();
}
