import { usePageTitle } from "../hooks/usePageTitle";
import { Services } from "./Services";

/** The two core disciplines as their own page. */
export function ServicesPage() {
  usePageTitle("Services — TODECORE Studio");

  return <Services />;
}
