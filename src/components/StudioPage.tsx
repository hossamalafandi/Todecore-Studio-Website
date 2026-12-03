import { Link } from "react-router-dom";
import { studioPage } from "../data/pages";
import { usePageTitle } from "../hooks/usePageTitle";
import { ArrowUpRight } from "./Icons";
import { PageContact } from "./PageContact";
import { PageMasthead } from "./PageMasthead";
import styles from "./StudioPage.module.css";

/** The studio page: practice, disciplines and a route into the work. */
export function StudioPage() {
  usePageTitle("Studio — TODECORE Studio");

  return (
    <>
      <PageMasthead
        eyebrow={studioPage.eyebrow}
        range={studioPage.range}
        title={studioPage.title}
        intro={studioPage.intro}
      />

      <section className={styles.section} aria-labelledby="studio-practice">
        <div className={styles.headingRow}>
          <p className="section-index">01 / Practice</p>
          <p className={styles.note}>Architecture / Interiors / Visualization</p>
        </div>

        <div className={styles.copyGrid}>
          <h2 id="studio-practice" className={styles.lead}>
            {studioPage.copy[0]}
          </h2>
          <p className={styles.secondary}>{studioPage.copy[1]}</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="studio-disciplines">
        <div className={styles.headingRow}>
          <p className="section-index">02 / Disciplines</p>
          <Link to="/services" className="text-link">
            All services
            <ArrowUpRight />
          </Link>
        </div>

        <ul className={styles.list} id="studio-disciplines">
          {studioPage.disciplines.map((discipline, index) => (
            <li key={discipline.title}>
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.disciplineTitle}>{discipline.title}</h3>
              <p className={styles.disciplineText}>{discipline.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <PageContact />
    </>
  );
}
