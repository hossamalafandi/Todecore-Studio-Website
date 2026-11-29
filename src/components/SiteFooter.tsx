import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <p>Architecture &amp; design studio</p>
        <p>Hama, Syria / Working internationally</p>
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        <Logo />
      </div>

      <div className={styles.legal}>
        <span>© 2026 TODECORE Studio</span>
        <span>All rights reserved</span>
        <span>Site by TODECORE</span>
      </div>
    </footer>
  );
}
