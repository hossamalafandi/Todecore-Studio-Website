import { usePageTitle } from "../hooks/usePageTitle";
import { Projects } from "./Projects";

/** The project archive as its own page. */
export function ProjectsPage() {
  usePageTitle("Projects — TODECORE Studio");

  return <Projects />;
}
