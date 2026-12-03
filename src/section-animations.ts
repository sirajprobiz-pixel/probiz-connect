import "./section-animations.css";

const main = document.getElementById("main-content");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const registered = new WeakSet<Element>();
const staggered = new WeakSet<Element>();
const running = new Set<Animation>();
const motionImages = new Set<HTMLElement>();
const selector = [
  "section .eyebrow", ".coaches-intro", ".coach-card-item",
  ".membership-title", ".membership-subtitle", ".faq-title", ".faq-intro",
  ".footer-grid > *", ".footer-bottom-bar", ".trusted-companies-heading",
  ".resource-heading", ".resource-folders > *", ".resource-hint",
  ".ib-head", ".ib-frame", ".home-extras-heading",
  ".trust-copy > *", ".home-mascot-help", ".facilities-body",
  ".facilities-icon-img", ".coaches-navigation",
  ".academy-resources > .eyebrow", ".globe-reviews-action",
].join(",");
const groups = ".programs-list, .stats-grid, .testimonials-grid, .membership-grid, .faq-list";
const imageSelector = "#facilities .court-tile img, .home-capabilities-companion > img, .home-mascot-help-portrait img";
const collect = (root: Element, query: string) => [
  ...(root.matches(query) ? [root] : []), ...root.querySelectorAll(query),
];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    observer.unobserve(entry.target);
    if (reduced.matches || entry.target.contains(document.activeElement)) continue;
    const element = entry.target as HTMLElement;
    const index = Array.from(element.parentElement?.children || []).indexOf(element);
    const animation = element.animate([
      { opacity: 0, translate: "0 28px" }, { opacity: 1, translate: "0 0" },
    ], { duration: 850, delay: Math.min(Math.max(index, 0) * 75, 225), easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
    running.add(animation);
    animation.finished.catch(() => {}).finally(() => running.delete(animation));
  }
}, { threshold: .12, rootMargin: "0px 0px -24px 0px" });

function register(root: Element) {
  collect(root, selector).forEach(element => {
    if (registered.has(element)) return;
    registered.add(element);
    observer.observe(element);
  });
  const parents = new Set(collect(root, groups));
  const parent = root.closest(groups);
  if (parent) parents.add(parent);
  parents.forEach(group => group.querySelectorAll<HTMLElement>(".inview-item").forEach((element, index) => {
    if (staggered.has(element)) return;
    staggered.add(element);
    element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 270)}ms`);
  }));
  collect(root, imageSelector).forEach(image => motionImages.add(image as HTMLElement));
}
if (main) {
  register(main);
  const pending = new Set<Element>();
  let registrationFrame = 0;
  const flush = () => {
    registrationFrame = 0;
    const roots = [...pending].filter(root => root.isConnected);
    pending.clear();
    // Process a newly mounted subtree once, even when React adds nested nodes.
    roots.filter(root => !roots.some(parent => parent !== root && parent.contains(root))).forEach(register);
  };
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) if (node instanceof Element) pending.add(node);
      for (const node of record.removedNodes) if (node instanceof Element && !node.isConnected) {
        collect(node, selector).forEach(element => { observer.unobserve(element); registered.delete(element); });
      }
    }
    // Counter/text updates do not require another full-page selector scan.
    if (pending.size && !registrationFrame) registrationFrame = requestAnimationFrame(flush);
  }).observe(main, { childList: true, subtree: true });
}
reduced.addEventListener("change", () => {
  if (reduced.matches) { running.forEach(animation => animation.cancel()); running.clear(); }
});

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
  const moves: { image: HTMLElement; value: string }[] = [];
  for (const image of motionImages) {
    if (!image.isConnected) { motionImages.delete(image); continue; }
    const bounds = image.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) continue;
    const travel = ((innerHeight / 2 - (bounds.top + bounds.height / 2)) / innerHeight) * 16;
    moves.push({ image, value: `0 ${Math.max(-8, Math.min(8, travel))}px` });
  }
  // Group geometry reads before writes to avoid synchronous relayouts.
  progress.style.transform = `scaleX(${range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0})`;
  moves.forEach(({ image, value }) => { image.style.translate = value; });
}
function scheduleScrollMotion() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(renderScrollMotion);
}
window.addEventListener("scroll", scheduleScrollMotion, { passive: true });
window.addEventListener("resize", scheduleScrollMotion);
window.addEventListener("baseline:navigate", scheduleScrollMotion);
reduced.addEventListener("change", () => {
  motionImages.forEach(image => image.style.removeProperty("translate"));
  scheduleScrollMotion();
});
renderScrollMotion();
