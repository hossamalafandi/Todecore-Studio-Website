import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/motion";
import styles from "./StudioScene.module.css";

/**
 * The studio statement as the scene: monumental type, a narrow copy column and
 * a scale-through handoff into Services.
 */
export function StudioScene() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLSpanElement>(null);
  const growRef = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=95%",
          pin: pinRef.current,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(topRef.current, { autoAlpha: 0, duration: 0.25 }, 0)
        .to(copyRef.current, { autoAlpha: 0, y: -28, duration: 0.3 }, 0.05)
        .to(firstRef.current, { yPercent: -40, autoAlpha: 0, duration: 0.45 }, 0.12)
        .to(
          growRef.current,
          {
            scale: 8.5,
            yPercent: -22,
            ease: "power2.in",
            duration: 0.85,
          },
          0.1,
        )
        .to(growRef.current, { autoAlpha: 0, duration: 0.16 }, 0.84);

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="studio" className={styles.studio} ref={rootRef}>
      <div className={styles.pin} ref={pinRef}>
        <div className={styles.top} ref={topRef}>
          <p className="section-index">01 / Studio</p>
          <p className={styles.note}>
            Architecture / Interiors / Visualization
            <br />
            Technical delivery
          </p>
        </div>

        <div className={styles.main}>
          <h2 className={styles.statement}>
            <span className={styles.line}>
              <span className={styles.lineInner} ref={firstRef}>
                The essential,
              </span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner} ref={growRef}>
                designed in full.
              </span>
            </span>
          </h2>

          <div className={styles.copy} ref={copyRef}>
            <p>
              TODECORE is an architecture and design studio working across
              buildings, interiors and visualization. We develop each project from
              the first idea through technical resolution, keeping the architecture,
              the material palette and the experience of the space in one continuous
              line.
            </p>
            <p>
              Our work is rooted in clarity: a strong spatial idea, a precise
              material language, and drawings that can be built.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
