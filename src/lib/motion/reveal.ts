/**
 * Shared reveal controller.
 *
 * Combines an IntersectionObserver (efficient, threshold-based) with a
 * scroll-position safety scan. The safety scan guarantees that an element is
 * still revealed if the viewport jumps past it — for example an anchor
 * navigation or a fast flick — so content can never get stranded invisible.
 */

const registry = new Set<HTMLElement>();
let observer: IntersectionObserver | null = null;
let raf = 0;

function reveal(element: HTMLElement) {
  if (!registry.has(element)) return;
  element.classList.add("is-visible");
  registry.delete(element);
  observer?.unobserve(element);
}

function scan() {
  raf = 0;
  const limit = window.innerHeight * 0.92;
  for (const element of Array.from(registry)) {
    if (element.getBoundingClientRect().top < limit) reveal(element);
  }
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(scan);
}

function ensure() {
  if (observer) return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target as HTMLElement);
      }
    },
    { threshold: 0.01, rootMargin: "0px 0px -5% 0px" },
  );
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

export function registerReveal(element: HTMLElement): () => void {
  ensure();
  registry.add(element);
  observer?.observe(element);
  schedule();
  return () => {
    registry.delete(element);
    observer?.unobserve(element);
  };
}
