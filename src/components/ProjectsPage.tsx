import { Link } from "react-router-dom";
import { projects } from "../data/site";
import { projectsPage } from "../data/pages";
import { usePageTitle } from "../hooks/usePageTitle";
import { ArrowUpRight } from "./Icons";
import { PageContact } from "./PageContact";
import { PageMasthead } from "./PageMasthead";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./ProjectsPage.module.css";

/** The complete archive as a vertical index. */
export function ProjectsPage() {
  usePageTitle("Projects — TODECORE Studio");

  return (
    <>
      <PageMasthead
        eyebrow={projectsPage.eyebrow}
        range={projectsPage.range}
        title={projectsPage.title}
        intro={projectsPage.intro}
      />

      <section className={styles.section} aria-labelledby="archive-title">
        <div className={styles.headingRow}>
          <p className="section-index">Archive</p>
          <p className={styles.note}>
            {String(projects.length).padStart(2, "0")} projects / 2024–2026
          </p>
        </div>

        <div className={styles.list} id="archive-title">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/work/${project.id}`}
              className={styles.row}
            >
              <div className={styles.media}>
                <ResponsiveImage
                  image={project.image}
                  className={styles.image}
                  loading="lazy"
                />
              </div>

              <div className={styles.body}>
                <div className={styles.metaTop}>
                  <span className={styles.index}>{project.index}</span>
                  <span>{project.year}</span>
                </div>

                <h2 className={styles.title}>{project.title}</h2>
                <p className={styles.subtitle}>
                  {project.subtitle} / {project.location}
                </p>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.metaBottom}>
                  <span>{project.scope.join(" / ")}</span>
                  <span className={styles.cta}>
                    View project
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <PageContact />
    </>
  );
}
