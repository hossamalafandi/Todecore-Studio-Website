import styles from "./Logo.module.css";

type Props = {
  className?: string;
};

/**
 * Typographic recreation of the studio wordmark.
 * Tight negative tracking and heavy weight are intentional; the mark is text,
 * not an image, so it stays sharp at every size and in the footer crop.
 */
export function Logo({ className }: Props) {
  return (
    <span
      className={`${styles.logo} ${className ?? ""}`.trim()}
      translate="no"
    >
      <span className={styles.type}>TODECOR</span>
      <span className={styles.copyright} aria-hidden="true">
        ©
      </span>
    </span>
  );
}
