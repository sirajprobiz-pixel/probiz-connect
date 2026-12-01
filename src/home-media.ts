// Manage the decorative hero video without playing media on hidden pages.
const video = document.querySelector<HTMLVideoElement>("#hero-background-video");
const toggle = document.querySelector<HTMLButtonElement>("#hero-video-toggle");
const hero = document.querySelector<HTMLElement>("#hero");
if (video && toggle && hero) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let pausedByUser = motion.matches;
  let visible = true;
  let failed = false;
  video.muted = true;
  const isHomepage = () => location.pathname === "/";
  const sync = () => {
    if (failed || pausedByUser || !visible || document.hidden || !isHomepage()) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay may be blocked; leave a working play control and poster.
        if (video.paused && visible && !document.hidden && isHomepage()) {
          pausedByUser = true;
          updateControl();
        }
      });
    }
  };
  const updateControl = () => {
    const paused = video.paused;
    toggle.textContent = paused ? "Play video" : "Pause video";
    toggle.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
    toggle.setAttribute("aria-pressed", String(paused));
  };
  video.addEventListener("playing", () => {
    video.classList.add("is-ready");
    updateControl();
  });
  video.addEventListener("pause", updateControl);
  const showFallback = () => {
    failed = true;
    video.pause();
    video.classList.remove("is-ready");
    toggle.hidden = true;
  };
  video.addEventListener("error", showFallback);
  video.querySelector("source")?.addEventListener("error", showFallback);
  toggle.addEventListener("click", () => {
    pausedByUser = !video.paused;
    sync();
    updateControl();
  });
  motion.addEventListener("change", () => {
    pausedByUser = motion.matches;
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold: 0 }).observe(hero);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("baseline:navigate", sync);
  toggle.hidden = false;
  updateControl();
  sync();
}
