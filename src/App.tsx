import { useCallback, useEffect, useState } from "react";
import { SiteHeader } from "./components/SiteHeader";
import { Opening } from "./components/Opening";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Approach } from "./components/Approach";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { SiteFooter } from "./components/SiteFooter";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { ScrollTrigger } from "./lib/motion";

export default function App() {
  useSmoothScroll();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleHeroReveal = useCallback((revealed: boolean) => {
    setHeroRevealed(revealed);
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timeout = window.setTimeout(refresh, 1200);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (!reducedMotion) return;

    const update = () => {
      const intro = document.querySelector<HTMLElement>("[data-intro]");
      if (!intro) return;
      setHeroRevealed(intro.getBoundingClientRect().bottom <= 1);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reducedMotion]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {heroRevealed && <SiteHeader />}

      <main id="main" tabIndex={-1}>
        <Opening onReveal={handleHeroReveal} />
        <Projects />
        <Services />
        <Approach />
        <Experience />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
