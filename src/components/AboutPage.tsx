import { aboutPage } from "../data/pages";
import { approachStages, experience, site } from "../data/site";
import { experienceVideo } from "../data/media";
import { usePageTitle } from "../hooks/usePageTitle";
import { ArrowUpRight } from "./Icons";
import { PageContact } from "./PageContact";
import { PageMasthead } from "./PageMasthead";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./AboutPage.module.css";

/** About us: the method and the experience offer, without repeating the home scenes. */
export function AboutPage() {
  usePageTitle("About us — TODECORE Studio");

  return (
    <>
      <PageMasthead
        eyebrow={aboutPage.eyebrow}
        range={aboutPage.range}
        title={aboutPage.title}
        intro={aboutPage.intro}
      />

      <section className={styles.section} aria-labelledby="about-method">
        <div className={styles.headingRow}>
          <p className="section-index">01 / Method</p>
          <p className={styles.note}>Listen / Define / Resolve / Deliver</p>
        </div>

        <ol className={styles.stages} id="about-method">
          {approachStages.map((stage) => (
            <li key={stage.id}>
              <span className={styles.stageIndex}>{stage.index}</span>
              <h2 className={styles.stageTitle}>{stage.title}</h2>
              <p className={styles.stageText}>{stage.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="about-experience">
        <div className={styles.headingRow}>
          <p className="section-index">02 / Experience</p>
          <a
            href={experienceVideo.watchUrl}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Watch the walkthrough
            <ArrowUpRight />
          </a>
        </div>

        <div className={styles.experienceGrid}>
          <a
            href={experienceVideo.watchUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.media}
            aria-label="Watch the TODECORE Experience walkthrough, opens in a new tab"
          >
            <ResponsiveImage
              image={experienceVideo.poster}
              className={styles.image}
              loading="lazy"
            />
            <span className={styles.mediaLabel}>Live walkthrough / Unreal Engine</span>
          </a>

          <div className={styles.experienceBody}>
            <h2 id="about-experience" className={styles.experienceTitle}>
              Walk the building before it exists.
            </h2>
            <p className={styles.experienceText}>{experience.description}</p>

            <ul className={styles.tags}>
              {experience.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <div className={styles.experienceActions}>
              <a
                href={`mailto:${site.email}?subject=TODECORE%20Experience%20walkthrough`}
                className={styles.request}
              >
                Request a walkthrough
                <ArrowUpRight />
              </a>
              <p className={styles.noteText}>{experience.note}</p>
            </div>
          </div>
        </div>
      </section>

      <PageContact />
    </>
  );
}
