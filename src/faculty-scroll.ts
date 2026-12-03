// Desktop scroll advances the suite horizontally; smaller screens use native swipe.
const section = document.querySelector<HTMLElement>("#coaches")!;
const sticky = section.querySelector<HTMLElement>(".coaches-sticky")!;
const viewport = section.querySelector<HTMLElement>(".coaches-viewport")!;
const track = section.querySelector<HTMLElement>(".coaches-grid")!;
const progress = section.querySelector<HTMLElement>(".coaches-progress span")!;
const previous = document.querySelector<HTMLButtonElement>("#coach-prev")!;
const next = document.querySelector<HTMLButtonElement>("#coach-next")!;
const hint = section.querySelector<HTMLElement>(".coaches-hint")!;
const desktop = matchMedia("(min-width:1024px) and (min-height:720px) and (prefers-reduced-motion:no-preference)");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let onScreen = false;
let pinned = false;
let distance = 0;
let position = 0;
let frame = 0;
const clamp = (value: number) => Math.max(0, Math.min(distance, value));
function update() {
  frame = 0;
  if (location.pathname !== "/") return;
  position = clamp(pinned ? -section.getBoundingClientRect().top : viewport.scrollLeft);
  if (pinned) track.style.transform = `translate3d(${-position}px,0,0)`;
  progress.style.transform = `scaleX(${distance ? position / distance : 1})`;
  previous.disabled = position <= 1;
  next.disabled = position >= distance - 1;
}
function schedule() {
  if (location.pathname === "/" && onScreen && !frame) frame = requestAnimationFrame(update);
}
function measure() {
  if (location.pathname !== "/") return;
  const wasPinned = pinned;
  distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
  pinned = desktop.matches && distance > 1;
  section.toggleAttribute("data-pinned", pinned);
  // Fall back to native scrolling if zoom or longer copy needs more height.
  if (pinned && sticky.scrollHeight > innerHeight + 2) {
    pinned = false;
    section.removeAttribute("data-pinned");
  }
  section.style.height = pinned ? `${innerHeight + distance}px` : "";
  if (pinned) viewport.scrollLeft = 0;
  else {
    track.style.transform = "";
    if (wasPinned) viewport.scrollLeft = clamp(position);
  }
  hint.textContent = pinned ? "Scroll to explore →" : "Swipe or use the arrows";
  update();
}
function move(direction: number) {
  const card = track.firstElementChild as HTMLElement;
  const gap = parseFloat(getComputedStyle(track).gap) || 24;
  const target = clamp(position + direction * (card.offsetWidth + gap));
  const behavior = reduced.matches ? "instant" : "smooth";
  if (pinned) window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + target, behavior });
  else viewport.scrollTo({ left: target, behavior });
}
previous.addEventListener("click", () => move(-1));
next.addEventListener("click", () => move(1));
viewport.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }
});
// Horizontal trackpad gestures also advance a pinned track.
viewport.addEventListener("wheel", event => {
  if (!pinned || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  const target = clamp(position + event.deltaX);
  if (target === position) return;
  event.preventDefault();
  window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + target, behavior: "instant" });
}, { passive: false });
window.addEventListener("scroll", schedule, { passive: true });
viewport.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", measure);
window.addEventListener("baseline:navigate", measure);
new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; if (onScreen) schedule(); }, { rootMargin: "400px" }).observe(section);
desktop.addEventListener("change", measure);
new ResizeObserver(measure).observe(viewport);
new ResizeObserver(measure).observe(track);
document.fonts.ready.then(measure);
measure();
