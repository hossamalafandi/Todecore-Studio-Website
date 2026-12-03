import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger, scrollToHash, scrollToTop } from "../lib/motion";

/**
 * Keeps SPA navigation honest: project pages open at the top, the first home
 * load is left to the browser, and header links that point at home sections
 * land on the right section after the home has mounted.
 */
export function ScrollManager() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    const cameFromAnotherPage = previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    let timer = 0;
    let frame = 0;

    if (location.hash) {
      timer = window.setTimeout(() => {
        // Recalculate pinned sections before measuring the target, otherwise
        // the smooth scroll can aim at pre-pin positions.
        ScrollTrigger.refresh();
        frame = requestAnimationFrame(() => {
          scrollToHash(location.hash, false);
        });
      }, 200);
    } else if (location.pathname !== "/" || cameFromAnotherPage) {
      scrollToTop(false);
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 160);
    }

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [location.pathname, location.hash]);

  return null;
}
