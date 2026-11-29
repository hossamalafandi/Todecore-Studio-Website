import { useEffect } from "react";
import {
  initSmoothScroll,
  prefersReducedMotion,
  refreshScrollTriggers,
} from "../lib/motion";

/**
 * Boots Lenis and keeps ScrollTrigger in sync. No-op when the visitor asks
 * for reduced motion, so native scrolling remains in control.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    let disposed = false;

    document.fonts?.ready.then(() => {
      if (!disposed) refreshScrollTriggers();
    });

    if (prefersReducedMotion()) {
      document.documentElement.classList.add("reduced-motion");
    }

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
}
