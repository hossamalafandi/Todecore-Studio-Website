import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { chapters } from "./lib/chapters";
import { lockScroll } from "../lib/motion";
import { Close } from "../components/Icons";
import { Logo } from "../components/Logo";
import styles from "./IndexOverlay.module.css";

type Props = {
  open: boolean;
  active: string | null;
  onClose: () => void;
  onChapter: (id: string) => void;
};

/**
 * Full-screen index. It replaces the conventional navigation bar on the home
 * page while keeping every destination (chapters and standalone pages)
 * reachable.
 */
export function IndexOverlay({ open, active, onClose, onChapter }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lockScroll(false);
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="index-title"
    >
      <div className={styles.inner}>
        <div className={styles.top}>
          <Logo className={styles.wordmark} />
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close index"
            data-cursor="Close"
          >
            <span>Close</span>
            <Close />
          </button>
        </div>

        <h2 id="index-title" className="sr-only">
          Index
        </h2>

        <nav className={styles.chapters} aria-label="Chapters">
          <ol>
            {chapters.map((chapter, i) => (
              <li
                key={chapter.id}
                style={{ "--i": i } as CSSProperties}
              >
                <a
                  href={`#${chapter.id}`}
                  className={
                    active === chapter.id ? styles.chapterActive : undefined
                  }
                  data-cursor="Go"
                  onClick={(event) => {
                    event.preventDefault();
                    onChapter(chapter.id);
                  }}
                >
                  <span className={styles.number}>{chapter.index}</span>
                  <span className={styles.label}>{chapter.label}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.footer}>
          <div className={styles.pages}>
            <p className={styles.groupLabel}>Studio pages</p>
            <Link to="/services" onClick={onClose}>
              Services
            </Link>
            <Link to="/projects" onClick={onClose}>
              Projects archive
            </Link>
            <Link to="/about" onClick={onClose}>
              About us
            </Link>
          </div>

          <div className={styles.contact}>
            <p className={styles.groupLabel}>Contact</p>
            <a href="mailto:hello@todecore.com">hello@todecore.com</a>
            <p className={styles.meta}>Hama, Syria / Working internationally</p>
          </div>
        </div>
      </div>
    </div>
  );
}
