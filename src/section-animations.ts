import "./section-animations.css";

// Animate individual content blocks so sticky sections and horizontal tracks
// retain their own positioning and scroll transforms.
const main = document.getElementById("main-content");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const registered = new WeakSet<Element>();
const running = new Set<Animation>();
const selector = [
  "section .eyebrow", ".coaches-intro", ".coach-card-item",
  ".membership-title", ".membership-subtitle", ".faq-title", ".faq-intro",
  ".footer-grid > *", ".footer-bottom-bar", ".trusted-companies-heading",
  ".resource-heading", ".resource-folders > *", ".resource-hint",
  ".ib-head", ".ib-frame", ".home-extras-heading",
  ".trust-copy > *", ".home-mascot-help",
  ".facilities-body", ".facilities-icon-img", ".coaches-navigation",
  ".academy-resources > .eyebrow", ".globe-reviews-action",
].join(",");

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    observer.unobserve(entry.target);
    if (reduced.matches || entry.target.contains(document.activeElement)) continue;
    const element = entry.target as HTMLElement;
    const index = Array.from(element.parentElement?.children || []).indexOf(element);
    const animation = element.animate([
      { opacity: 0, translate: "0 28px" },
      { opacity: 1, translate: "0 0" },
    ], { duration: 850, delay: Math.min(Math.max(index, 0) * 75, 225), easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
    running.add(animation);
    animation.finished.catch(() => {}).finally(() => running.delete(animation));
  }
}, { threshold: .12, rootMargin: "0px 0px -24px 0px" });

function register() {
  if (!main) return;
  main.querySelectorAll<HTMLElement>(selector).forEach(element => {
    if (registered.has(element)) return;
    registered.add(element);
    observer.observe(element);
  });
  // Existing reveals keep their original movement, with a consistent stagger.
  main.querySelectorAll<HTMLElement>(".programs-list, .stats-grid, .testimonials-grid, .membership-grid, .faq-list").forEach(group => {
    group.querySelectorAll<HTMLElement>(".inview-item").forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 270)}ms`);
    });
  });
}
register();
// The homepage mixes static HTML and independently mounted React sections.
// Watch mounts rather than assuming the React roots have committed on import.
if (main) {
  const mounts = new MutationObserver(register);
  mounts.observe(main, { childList: true, subtree: true });
}
reduced.addEventListener("change", () => {
  if (reduced.matches) {
    running.forEach(animation => animation.cancel());
    running.clear();
  }
});

// Scroll-linked image movement and page progress complement the entrance reveals.
const progress = document.createElement("div");
progress.className = "home-scroll-progress";
progress.setAttribute("aria-hidden", "true");
if (main) document.body.append(progress);
let scrollFrame = 0;
function renderScrollMotion() {
  scrollFrame = 0;
  const home = location.pathname === "/";
  progress.hidden = !home || reduced.matches;
  if (!home || reduced.matches || !main) return;
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0})`;
  main.querySelectorAll<HTMLElement>("#facilities .court-tile img, .home-capabilities-companion > img, .home-mascot-help-portrait img").forEach(image => {
    const bounds = image.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    const travel = ((innerHeight / 2 - (bounds.top + bounds.height / 2)) / innerHeight) * 16;
    image.style.translate = `0 ${Math.max(-8, Math.min(8, travel))}px`;
  });
}
function scheduleScrollMotion() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(renderScrollMotion);
}
window.addEventListener("scroll", scheduleScrollMotion, { passive: true });
window.addEventListener("resize", scheduleScrollMotion);
window.addEventListener("baseline:navigate", scheduleScrollMotion);
reduced.addEventListener("change", () => {
  main?.querySelectorAll<HTMLElement>("[style]").forEach(element => {
    if (element.style.translate) element.style.translate = "";
  });
  scheduleScrollMotion();
});
renderScrollMotion();
