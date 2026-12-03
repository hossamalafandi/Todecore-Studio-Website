import {
  primaryCapabilities,
  supportCapabilities,
} from "../data/site";
import { servicesPage } from "../data/pages";
import { usePageTitle } from "../hooks/usePageTitle";
import { PageContact } from "./PageContact";
import { PageMasthead } from "./PageMasthead";
import styles from "./ServicesPage.module.css";

/** Full service list: the two core disciplines and the technical services. */
export function ServicesPage() {
  usePageTitle("Services — TODECORE Studio");

  const core = primaryCapabilities.map((capability, index) => ({
    key: capability.id,
    index: String(index + 1).padStart(2, "0"),
    title: capability.title,
    description: capability.description,
    scope: capability.scope,
  }));

  const technical = supportCapabilities.map((capability) => ({
    key: capability.title,
    index: capability.index,
    title: capability.title,
    description: capability.description,
    scope: capability.scope,
  }));

  return (
    <>
      <PageMasthead
        eyebrow={servicesPage.eyebrow}
        range={servicesPage.range}
        title={servicesPage.title}
        intro={servicesPage.intro}
      />

      <section className={styles.section} aria-labelledby="services-core">
        <div className={styles.headingRow}>
          <p className="section-index">01 / Core disciplines</p>
          <p className={styles.note}>The center of the practice</p>
        </div>

        <ul className={styles.list} id="services-core">
          {core.map((offering) => (
            <li key={offering.key}>
              <div className={styles.titleBlock}>
                <span className={styles.index}>{offering.index}</span>
                <h2 className={styles.title}>{offering.title}</h2>
              </div>
              <p className={styles.description}>{offering.description}</p>
              <ul className={styles.scope}>
                {offering.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="services-technical">
        <div className={styles.headingRow}>
          <p className="section-index">02 / Technical services</p>
          <p className={styles.note}>Carried through the same work</p>
        </div>

        <ul className={styles.list} id="services-technical">
          {technical.map((offering) => (
            <li key={offering.key}>
              <div className={styles.titleBlock}>
                <span className={styles.index}>{offering.index}</span>
                <h2 className={styles.title}>{offering.title}</h2>
              </div>
              <p className={styles.description}>{offering.description}</p>
              <ul className={styles.scope}>
                {offering.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <PageContact />
    </>
  );
}
