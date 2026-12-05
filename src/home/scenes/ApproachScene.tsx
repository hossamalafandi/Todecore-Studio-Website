import { useLayoutEffect, useRef } from "react";
import { homeApproachStages } from "../lib/content";
import { media } from "../../data/media";
import { gsap } from "../../lib/motion";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ApproachScene.module.css";

/**
 * Four stages moving through one architectural image. Each word arrives from
 * depth, grows past the camera and hands over to the next; the counter and the
 * rail follow.
 */
export function ApproachScene() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = pinRef.current;
        if (!pin) return;

        const stages = gsap.utils.toArray<HTMLElement>("[data-stage]");
        gsap.set(stages, { opacity: 0, scale: 0.92 });
        gsap.set(stages[0], { opacity: 1, scale: 1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "+=300%",
            pin,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!counterRef.current) return;
              const step =
                Math.round(self.progress * (stages.length - 1)) + 1;
              counterRef.current.textContent = `${String(step).padStart(
                2,
                "0",
              )} / ${String(stages.length).padStart(2, "0")}`;
            },
          },
        });

        stages.forEach((stage, index) => {
          if (index === 0) return;
          timeline
            .to(
              stages[index - 1],
              {
                opacity: 0,
                scale: 1.12,
                yPercent: -8,
                duration: 0.3,
                ease: "power2.in",
              },
              index - 1,
            )
            .fromTo(
              stage,
              { opacity: 0, scale: 0.9, yPercent: 8 },
              {
                opacity: 1,
                scale: 1,
                yPercent: 0,
                duration: 0.38,
                ease: "power2.out",
              },
              index - 1 + 0.2,
            );
        });

        const imageTween = gsap.fromTo(
          mediaRef.current,
          { scale: 1.04, yPercent: -2 },
          {
            scale: 1.16,
            yPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "+=300%",
              scrub: true,
            },
          },
        );

        return () => {
          imageTween.kill();
          timeline.scrollTrigger?.kill();
          timeline.kill();
          gsap.set(stages, { clearProps: "opacity,transform" });
        };
      });

      return () => mm.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="approach" className={styles.approach} ref={rootRef}>
      <div className={styles.pin} ref={pinRef}>
        <div className={styles.media} ref={mediaRef}>
          <ResponsiveImage
            image={media.approachScene}
            className={styles.image}
            loading="lazy"
          />
        </div>
        <div className={styles.scrim} aria-hidden="true" />

        <div className={styles.top}>
          <p className="section-index">04 / Our Approach</p>
          <div className={styles.topRight}>
            <span className={styles.counter} ref={counterRef}>
              01 / 04
            </span>
            <p className={styles.range}>Concept to construction</p>
          </div>
        </div>

        <div className={styles.stages}>
          {homeApproachStages.map((stage) => (
            <article className={styles.stage} data-stage key={stage.id}>
              <p className={styles.index}>{stage.index}</p>
              <h2 className={styles.title} data-cursor="Process">
                {stage.title}
              </h2>
              <p className={styles.description}>{stage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
