import { site } from "../data/site";
import { ArrowUpRight } from "./Icons";
import styles from "./PageContact.module.css";

/** Shared closing block for the standalone pages. */
export function PageContact() {
  return (
    <section className={styles.contact} aria-labelledby="page-contact-title">
      <div className={styles.topline}>
        <p className="section-index">Contact</p>
        <p className={styles.meta}>
          {site.location} / {site.timezone}
        </p>
      </div>

      <div className={styles.grid}>
        <h2 id="page-contact-title" className={styles.title}>
          <span className={styles.line}>
            <span>Start with</span>
          </span>
          <span className={styles.line}>
            <span>a conversation.</span>
          </span>
        </h2>

        <div className={styles.aside}>
          <p className={styles.copy}>
            Tell us about the site, the brief, or the idea you are still shaping.
            Include the location, approximate area and timeline if you have them.
          </p>

          <a
            href={`mailto:${site.email}?subject=Project%20enquiry%20—%20TODECORE`}
            className={styles.email}
          >
            {site.email}
            <ArrowUpRight />
          </a>

          <p className={styles.audiences}>
            Private clients <span>/</span> Developers <span>/</span> Design practices
          </p>
        </div>
      </div>
    </section>
  );
}
