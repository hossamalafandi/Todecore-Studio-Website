import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";
import { ArrowUpRight } from "./Icons";
import styles from "./NotFound.module.css";

export function NotFound() {
  usePageTitle("Page not found — TODECORE Studio");

  return (
    <section id="top" className={styles.page}>
      <div className={styles.topline}>
        <p className="section-index">404</p>
        <p className={styles.label}>Page not found</p>
      </div>

      <div className={styles.main}>
        <h1 className={styles.title}>
          This page
          <br />
          isn’t here.
        </h1>
        <Link to="/" className={styles.back}>
          Back to TODECORE
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
