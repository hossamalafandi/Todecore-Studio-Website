import { useLayoutEffect, useRef, useState } from "react";
import { experience, site } from "../data/site";
import { experienceVideo } from "../data/media";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { ArrowUpRight, Play } from "./Icons";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Experience.module.css";

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    // The Google Drive player does not scale below ~700px; on phones open the
    // walkthrough in Drive instead of embedding a clipped player.
    if (window.matchMedia("(max-width: 700px)").matches) {
      window.open(experienceVideo.watchUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setPlaying(true);
  };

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
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-experience-frame]",
          start: "top 92%",
          once: true,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="experience" className={styles.section} ref={rootRef}>
      <div className={styles.header}>
        <p className="section-index">05 / TODECORE Experience</p>
        <p className={styles.range}>Interactive architectural presentation</p>
      </div>

      <div className={styles.introRow}>
        <h2 className={styles.title} data-experience-heading ref={headingRef}>
          Walk the building before it exists.
        </h2>
        <p className={styles.description} data-experience-copy>
          {experience.description}
        </p>
      </div>

      <div className={styles.playerFrame} data-experience-frame>
        {playing ? (
          <iframe
            className={styles.iframe}
            src={`${experienceVideo.embedUrl}?autoplay=1`}
            title={experienceVideo.title}
            allow="autoplay; fullscreen"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button
            type="button"
            className={styles.posterButton}
            onClick={handlePlay}
            aria-label="Watch the TODECORE Experience walkthrough"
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
              Play the walkthrough
            </span>
          </button>
        )}
      </div>

      <div className={styles.footerRow}>
        <ul className={styles.tags}>
          {experience.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className={styles.actions}>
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
    </section>
  );
}
