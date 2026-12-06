import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteHeader } from "./components/SiteHeader";
import { ScrollManager } from "./components/ScrollManager";
import { HomePage } from "./components/HomePage";
import { ProjectPage } from "./components/ProjectPage";
import { StudioPage } from "./components/StudioPage";
import { ServicesPage } from "./components/ServicesPage";
import { ProjectsPage } from "./components/ProjectsPage";
import { AboutPage } from "./components/AboutPage";
import { NotFound } from "./components/NotFound";
import { SiteFooter } from "./components/SiteFooter";
import { HeroLab } from "./lab/HeroLab";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { ScrollTrigger } from "./lib/motion";

export default function App() {
  useSmoothScroll();
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const isLab = pathname === "/hero-lab";

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timeout = window.setTimeout(refresh, 1200);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {!onHome && !isLab && <SiteHeader />}
      <ScrollManager />

      <main id="main" tabIndex={-1}>        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hero-lab" element={<HeroLab />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isLab && <SiteFooter />}
    </>
  );
}
