import { HomeChrome } from "./HomeChrome";
import { CustomCursor } from "./CustomCursor";
import { HeroScene } from "./scenes/HeroScene";
import { StudioScene } from "./scenes/StudioScene";
import { ServicesScene } from "./scenes/ServicesScene";
import { ProjectsScene } from "./scenes/ProjectsScene";
import { ApproachScene } from "./scenes/ApproachScene";
import { ExperienceScene } from "./scenes/ExperienceScene";
import { ContactScene } from "./scenes/ContactScene";

/**
 * The home as one continuous presentation. The chrome is home-only, so every
 * other route keeps the site header and its own layout.
 */
export function ImmersiveHome() {
  return (
    <>
      <HomeChrome />
      <HeroScene />
      <StudioScene />
      <ServicesScene />
      <ProjectsScene />
      <ApproachScene />
      <ExperienceScene />
      <ContactScene />
      <CustomCursor />
    </>
  );
}
