import { usePageTitle } from "../hooks/usePageTitle";
import { ImmersiveHome } from "../home/ImmersiveHome";

/**
 * The homepage is the immersive presentation; all other routes keep their
 * existing layouts and the shared site header.
 */
export function HomePage() {
  usePageTitle("TODECORE Studio — Architecture, Interiors & Visualization");

  return <ImmersiveHome />;
}
