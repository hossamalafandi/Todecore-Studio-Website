import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/motion";
import styles from "./StudioScene.module.css";

const WORDS = ["The", "essential,", "designed", "in", "full."];
const STEP = 360 / WORDS.length;
const RADIUS = 560;

/**
 * The studio statement as a 3D type ring. The ring is tilted 25°, shifted right
 * and partly off-screen; scrolling spins it through the sentence. The final
 * period becomes a full-screen disc that hands over to Services.
 */
export function StudioScene() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
      const rotation = { value: 0 };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=300%",
          pin: pinRef.current,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(topRef.current, { autoAlpha: 0, duration: 0.1 }, 0)
        .to(
          copyRef.current,
          { autoAlpha: 0, y: -24, duration: 0.2, ease: "power2.out" },
          0.1,
        )
        .to(
          rotation,
          {
            value: -288,
            ease: "none",
            duration: 0.82,
            onUpdate: () => {
              ringRef.current?.style.setProperty(
                "--ring-rot",
                `${rotation.value}deg`,
              );
            },
          },
          0,
        )
        .to(ringRef.current, { autoAlpha: 0, duration: 0.1 }, 0.82)
        .fromTo(
          dotRef.current,
          { scale: 0.01, autoAlpha: 1 },
          { scale: 260, autoAlpha: 1, duration: 0.18, ease: "power2.in" },
          0.82,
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
      <h2 className="sr-only">The essential, designed in full.</h2>
      <div className={styles.pin} ref={pinRef}>
        <div className={styles.top} ref={topRef}>
          <p className="section-index">01 / Studio</p>
          <p className={styles.note}>
            Architecture / Interiors / Visualization
            <br />
            Technical delivery
          </p>
        </div>

        <div className={styles.stage} data-cursor="Spin">
          <div className={styles.ringScene}>
            <div className={styles.ring} ref={ringRef} aria-hidden="true">
              <span className={styles.rim} />
              {WORDS.map((word, index) => (
                <span
                  key={word}
                  className={styles.slot}
                  style={{
                    transform: `rotateY(${index * STEP}deg) translateZ(${RADIUS}px)`,
                  }}
                >
                  <span className={styles.word}>{word}</span>
                </span>
              ))}
            </div>
          </div>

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

          <div className={styles.dot} ref={dotRef} aria-hidden="true" />
        </div>

        <div className={styles.fallback}>
          <h2 className={styles.fallbackTitle}>
            The essential,
            <br />
            designed in full.
          </h2>
          <p>
            TODECORE is an architecture and design studio working across buildings,
            interiors and visualization. We develop each project from the first idea
            through technical resolution, keeping the architecture, the material
            palette and the experience of the space in one continuous line.
          </p>
          <p>
            Our work is rooted in clarity: a strong spatial idea, a precise material
            language, and drawings that can be built.
          </p>
        </div>

        <p className={styles.edge} aria-hidden="true">
          The practice / 2026
        </p>
      </div>
    </section>
  );
}
