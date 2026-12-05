import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/motion";
import styles from "./StudioScene.module.css";

/**
 * The studio statement, type only and centred. On desktop the scene pins and
 * the artificial dot on the “i” of “in” grows with scroll until it fills the
 * screen, handing over to Services. The dot is a shape, not a scaled image.
 */
export function StudioScene() {
  const rootRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<HTMLParagraphElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=170%",
          pin: innerRef.current,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(topRef.current, { autoAlpha: 0, duration: 0.06 }, 0)
        .to(edgeRef.current, { autoAlpha: 0, duration: 0.06 }, 0)
        .to(
          copyRef.current,
          { autoAlpha: 0, y: -18, duration: 0.12, ease: "power2.out" },
          0.04,
        )
        .to(
          dotRef.current,
          { scale: 220, duration: 0.82, ease: "power2.in" },
          0.06,
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="studio" className={styles.studio} ref={rootRef}>
      <div className={styles.inner} ref={innerRef}>
        <div className={styles.top} ref={topRef}>
          <p className="section-index">01 / Studio</p>
          <p className={styles.note}>
            Architecture / Interiors / Visualization
            <br />
            Technical delivery
          </p>
        </div>

        <div className={styles.center}>
          <h2
            className={styles.statement}
            ref={statementRef}
            aria-label="The essential, designed in full."
          >
            <span className={styles.line} aria-hidden="true">
              The essential,
            </span>
            <span className={styles.line} aria-hidden="true">
              designed{" "}
              <span className={styles.inWord}>
                <span className={styles.iWrap}>
                  <span className={styles.iStem}>ı</span>
                  <span className={styles.dot} ref={dotRef} />
                </span>
                n
              </span>{" "}
              full.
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

        <p className={styles.edge} ref={edgeRef} aria-hidden="true">
          The practice / 2026
        </p>
      </div>
    </section>
  );
}
