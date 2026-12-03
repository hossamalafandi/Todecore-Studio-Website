import { usePageTitle } from "../hooks/usePageTitle";
import { Hero } from "./Hero";
import { StudioIntro } from "./StudioIntro";
import { Services } from "./Services";
import { Projects } from "./Projects";
import { Approach } from "./Approach";
import { Experience } from "./Experience";
import { Contact } from "./Contact";

/**
 * The homepage in its final order: hero, studio, services, projects,
 * approach, experience, contact.
 */
export function HomePage() {
  usePageTitle("TODECORE Studio — Architecture, Interiors & Visualization");

  return (
    <>
      <Hero />
      <StudioIntro />
      <Services />
      <Projects />
      <Approach />
      <Experience />
      <Contact />
    </>
  );
}
