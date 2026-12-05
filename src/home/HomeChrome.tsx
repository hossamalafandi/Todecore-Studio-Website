import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, scrollToHash } from "../lib/motion";
import { Logo } from "../components/Logo";
import { chapters } from "./lib/chapters";
import { useActiveChapter } from "./lib/useActiveChapter";
import { IndexOverlay } from "./IndexOverlay";
import styles from "./HomeChrome.module.css";

/**
 * The home's entire navigation: a wordmark, a chapter rail, an index overlay
 * and a progress line. No conventional header bar.
 */
export function HomeChrome() {
  const [open, setOpen] = useState(false);
  const active = useActiveChapter();
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${value})`;
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
      scrollToHash(`#${id}`);
    }, 40);
  };

  return (
    <>
      <div className={styles.chrome} data-home-chrome>
        <span className={styles.progress} ref={progressRef} aria-hidden="true" />

        <a
          href="#top"
          className={styles.wordmark}
          data-cursor="Top"
          onClick={(event) => {
            event.preventDefault();
            go("top");
          }}
        >
          <Logo />
        </a>

        <nav className={styles.rail} aria-label="Chapters">
          <ol>
            {chapters.map((chapter) => {
              const isActive = active === chapter.id;
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    className={isActive ? styles.railActive : undefined}
                    aria-current={isActive ? "true" : undefined}
                    data-cursor="Go"
                    onClick={(event) => {
                      event.preventDefault();
                      go(chapter.id);
                    }}
                  >
                    <span className={styles.railLabel}>{chapter.label}</span>
                    <span className={styles.railIndex}>{chapter.index}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <button
          type="button"
          className={styles.indexButton}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          data-cursor="Index"
        >
          <span>Index</span>
          <span className={styles.glyph} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <IndexOverlay
        open={open}
        active={active}
        onClose={() => setOpen(false)}
        onChapter={go}
      />
    </>
  );
}
