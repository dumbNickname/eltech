// Scroll reveals. Only elements that start below the fold get hidden, and only
// once this script runs, so the first screen never flashes and the page stays
// complete without JavaScript or with reduced motion.

export function initMotion() {
  if (typeof window === "undefined") return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
  const below = items.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
  if (!below.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("revealed");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  for (const el of below) {
    el.classList.add("reveal");
    io.observe(el);
  }
}
