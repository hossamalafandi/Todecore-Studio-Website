import { usePageTitle } from "../hooks/usePageTitle";
import { StudioIntro } from "./StudioIntro";

/** The studio introduction as its own page. */
export function StudioPage() {
  usePageTitle("Studio — TODECORE Studio");

  return <StudioIntro asPage />;
}
