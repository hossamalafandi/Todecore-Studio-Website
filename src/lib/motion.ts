import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let lenis: Lenis | null = null;

export { gsap, ScrollTrigger };

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(reducedMotionQuery).matches
  );
}

export function isDesktopMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 900px)").matches &&
    !prefersReducedMotion()
  );
}

export function initSmoothScroll(): () => void {
  if (typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.15,
    syncTouch: false,
    autoRaf: false,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time: number) => {
    lenis?.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export function lockScroll(locked: boolean): void {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
    return;
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

export function scrollToHash(
  href: string,
  updateHistory = true,
  immediate = false,
): void {
  const id = href.replace("#", "");
  const target = document.getElementById(id);
  if (!target) return;

  // Measure against the document, not as a Lenis element target: on a first
  // load the browser has already jumped to the hash, and an element target
  // then compounds that position and clamps to the end of the page.
  const bar = document.querySelector<HTMLElement>("header");
  const barHeight = bar?.offsetHeight ?? 84;
  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - barHeight - 24,
  );

  if (lenis) {
    lenis.scrollTo(top, {
      duration: immediate ? 0 : 1.35,
      immediate,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    window.scrollTo({ top, behavior: "auto" });
  }

  if (updateHistory && window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }
}

export function scrollToTop(smooth = false): void {
  if (lenis) {
    lenis.scrollTo(0, { immediate: !smooth, duration: smooth ? 1.1 : 0 });
    return;
  }
  window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
}

export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh();
}


