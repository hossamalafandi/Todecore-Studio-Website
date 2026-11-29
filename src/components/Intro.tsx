import { quoteLines } from "../data/quote";
import { ArrowDown } from "./Icons";
import { Logo } from "./Logo";
import styles from "./Intro.module.css";

/**
 * The opening statement. It is rendered as an overlay above the hero and
 * animated by `Opening`, which dissolves it in place to reveal the hero.
 * Under reduced motion it becomes a static block before the hero.
 */
export function Intro() {
  return (
    <div
      className={styles.intro}
      data-intro
      role="group"
      aria-label="TODECORE Studio introduction"
    >
      <div className={styles.logoStage} data-intro-logo>
        <Logo className={styles.logo} />
        <p className={styles.scrollCue}>
          <span>Scroll to begin</span>
          <ArrowDown />
        </p>
      </div>

      <div
        className={styles.quoteLines}
        role="group"
        aria-label="A studio statement on architecture"
      >
        {quoteLines.map((line) => (
          <span className={styles.line} data-intro-line key={line}>
            <span className={styles.lineInner} data-intro-line-inner>
              {line}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
