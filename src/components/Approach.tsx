import { useLayoutEffect, useRef } from "react";
import { approachStages } from "../data/site";
import { media } from "../data/media";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Approach.module.css";

export function Approach() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-approach-line]", {
        yPercent: 112,
        duration: 1.05,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-approach-copy]", {
        y: 20,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const scene = sceneRef.current;
        if (!scene) return;

        scene.classList.add(styles.pinned);
        const stages = gsap.utils.toArray<HTMLElement>("[data-stage]");
        gsap.set(stages, { opacity: 0 });
        gsap.set(stages[0], { opacity: 1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (railRef.current) {
                railRef.current.style.transform = `scaleY(${self.progress})`;
              }
              if (counterRef.current) {
                const step =
                  Math.round(self.progress * (stages.length - 1)) + 1;
                counterRef.current.textContent = `${String(step).padStart(
                  2,
                  "0",
                )} / ${String(stages.length).padStart(2, "0")}`;
              }
            },
          },
        });

        stages.forEach((stage, index) => {
          if (index === 0) return;
          timeline
            .to(
              stages[index - 1],
              { opacity: 0, yPercent: -6, duration: 0.32, ease: "power2.in" },
              index - 1,
            )
            .fromTo(
              stage,
              { opacity: 0, yPercent: 6 },
              { opacity: 1, yPercent: 0, duration: 0.4, ease: "power2.out" },
              index - 1 + 0.22,
            );
        });

        const imageTween = gsap.to(mediaRef.current, {
          scale: 1.12,
          yPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: "+=300%",
            scrub: true,
          },
        });

        return () => {
          imageTween.kill();
          scene.classList.remove(styles.pinned);
          gsap.set(stages, { clearProps: "opacity,transform" });
        };
      });

      return () => mm.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="approach" className={styles.section} ref={rootRef}>
      <div className={styles.header}>
        <div className={styles.headingRow}>
          <p className="section-index">04 / Our Approach</p>
          <p className={styles.range}>Concept to construction</p>
        </div>

        <div className={styles.headingGrid}>
          <h2 className={styles.heading} ref={headingRef}>
            <span className={styles.line}>
              <span data-approach-line>Plan. Design.</span>
            </span>
            <span className={styles.line}>
              <span data-approach-line>Visualize. Deliver.</span>
            </span>
          </h2>
          <p className={styles.intro} data-approach-copy>
            Four stages, one continuous process — from the first site question to the
            drawings that build it.
          </p>
        </div>
      </div>

      <div className={styles.scene} ref={sceneRef}>
        <div className={styles.media} ref={mediaRef}>
          <ResponsiveImage
            image={media.approachScene}
            className={styles.image}
            loading="lazy"
          />
          <div className={styles.scrim} aria-hidden="true" />
        </div>

        <div className={styles.sceneContent}>
          <div className={styles.sceneTop}>
            <p>Process</p>
            <p ref={counterRef}>01 / 04</p>
          </div>

          <div className={styles.stages}>
            {approachStages.map((stage) => (
              <article className={styles.stage} data-stage key={stage.id}>
                <p className={styles.stageIndex}>{stage.index}</p>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageDescription}>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.rail} aria-hidden="true">
          <span className={styles.railTrack} />
          <span className={styles.railFill} ref={railRef} />
        </div>
      </div>
    </section>
  );
}
