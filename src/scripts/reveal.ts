// Adds .is-visible to [data-reveal] and [data-draw] elements when they enter the viewport.
// Content stays visible without JS and with prefers-reduced-motion.
const items = document.querySelectorAll<HTMLElement>("[data-reveal], [data-draw]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
  items.forEach((el) => io.observe(el));
  // Fallback: anything already above the bottom of the viewport is drawn once scrolling settles,
  // even if the observer missed it (fast anchor jump, capture). Elements below stay animated.
  let t = 0;
  const settle = () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      items.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 900);
  };
  window.addEventListener("scroll", settle, { passive: true });
  window.addEventListener("load", settle);
}
