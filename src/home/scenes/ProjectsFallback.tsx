import { Link } from "react-router-dom";
import { projects } from "../../data/site";
import { ArrowUpRight } from "../../components/Icons";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ProjectsFallback.module.css";

/**
 * The archive without WebGL: a large snap gallery on phones and a three-up
 * grid for reduced-motion desktop visitors.
 */
export function ProjectsFallback() {
  return (
    <div className={styles.fallback}>
      <div className={styles.head}>
        <p className="section-index">03 / Selected projects</p>
        <p className={styles.range}>Projects / 2024–2026</p>
      </div>

      <h2 className={styles.title}>
        Selected
        <br />
        projects.
      </h2>

      <div className={styles.track}>
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/work/${project.id}`}
            className={styles.card}
          >
            <ResponsiveImage
              image={project.image}
              className={styles.image}
              loading="lazy"
            />
            <div className={styles.scrim} aria-hidden="true" />

            <div className={styles.body}>
              <p className={styles.context}>
                {project.index} / {project.subtitle}
              </p>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.meta}>
                {project.context} / {project.location} / {project.year}
              </p>
              <p className={styles.description}>{project.description}</p>
              <span className={styles.cta}>
                View project
                <ArrowUpRight />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className={styles.hint}>Swipe to explore</p>
    </div>
  );
}
