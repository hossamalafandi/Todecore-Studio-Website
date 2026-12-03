import { useLayoutEffect, useRef } from "react";
import { experience, site } from "../data/site";
import { experienceVideo } from "../data/media";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { ArrowUpRight, Play } from "./Icons";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Experience.module.css";

export function Experience({
  index = "05 / TODECORE Experience",
}: {
  index?: string;
} = {}) {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-experience-heading]", {
        y: 28,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-experience-copy]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from("[data-experience-frame]", {
        y: 26,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-experience-frame]",
          start: "top 86%",
          once: true,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="experience" className={styles.section} ref={rootRef}>
      <div className={styles.header}>
        <p className="section-index">{index}</p>
        <p className={styles.range}>Interactive architectural presentation</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.kicker} data-experience-copy>
            An additional capability
          </p>
          <h2 className={styles.title} data-experience-heading ref={headingRef}>
            Walk the building before it exists.
          </h2>
          <p className={styles.description} data-experience-copy>
            {experience.description}
          </p>

          <ul className={styles.tags} data-experience-copy>
            {experience.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className={styles.actions} data-experience-copy>
            <a
              href={`mailto:${site.email}?subject=TODECORE%20Experience%20walkthrough`}
              className={styles.watch}
            >
              Request a walkthrough
              <ArrowUpRight />
            </a>
            <p className={styles.note}>{experience.note}</p>
          </div>
        </div>

        <div className={styles.frame} data-experience-frame>
          <div className={styles.frameBar}>
            <span className={styles.live}>
              <span className={styles.liveDot} aria-hidden="true" />
              Live walkthrough
            </span>
            <span>Unreal Engine</span>
          </div>

          <a
            href={experienceVideo.watchUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.player}
            aria-label="Watch the walkthrough — TODECORE Experience, opens in a new tab"
          >
            <ResponsiveImage
              image={experienceVideo.poster}
              className={styles.poster}
              loading="lazy"
            />
            <span className={styles.playerScrim} aria-hidden="true" />
            <span className={styles.play} aria-hidden="true">
              <Play />
            </span>
            <span className={styles.playLabel} aria-hidden="true">
              Watch the walkthrough
            </span>
          </a>

          <div className={styles.frameCaption}>
            <span>TODECORE Experience / material + navigation review</span>
            <a
              href={experienceVideo.watchUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the TODECORE Experience walkthrough in a new tab"
            >
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
