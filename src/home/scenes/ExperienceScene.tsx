import { useLayoutEffect, useRef, useState } from "react";
import { experienceVideo } from "../../data/media";
import { homeDemo, homeExperience } from "../lib/content";
import { gsap } from "../../lib/motion";
import { ArrowUpRight, Play } from "../../components/Icons";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ExperienceScene.module.css";

/**
 * The walkthrough as the centrepiece: a full-width frame that opens from a
 * thin band, the real Drive player on desktop, and minimal copy around it.
 */
export function ExperienceScene() {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    if (window.matchMedia("(max-width: 700px)").matches) {
      window.open(experienceVideo.watchUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setPlaying(true);
  };

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from("[data-experience-line]", {
        yPercent: 112,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.fromTo(
        frameRef.current,
        { clipPath: "inset(14% 5% 14% 5%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top 92%",
            end: "top 38%",
            scrub: true,
          },
        },
      );
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="experience" className={styles.experience} ref={rootRef}>
      <div className={styles.head}>
        <p className="section-index">05 / TODECORE Experience</p>
        <p className={styles.range}>Interactive architectural presentation</p>
      </div>

      <div className={styles.intro}>
        <h2 className={styles.title} ref={titleRef} data-cursor="Demo">
          <span className={styles.line}>
            <span className={styles.lineInner} data-experience-line>
              Walk the building
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineInner} data-experience-line>
              before it exists.
            </span>
          </span>
        </h2>
        <p className={styles.description}>{homeExperience.description}</p>
      </div>

      <div className={styles.frame} ref={frameRef}>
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
            aria-label="Play the walkthrough, TODECORE Experience"
            data-cursor="Play"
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

      <div className={styles.strip}>
        <ul className={styles.tags}>
          {homeExperience.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <p className={styles.note}>{homeExperience.note}</p>
      </div>

      <div className={styles.demo}>
        <div className={styles.demoCopy}>
          <p className={styles.demoKicker}>{homeDemo.kicker}</p>
          <h3 className={styles.demoTitle}>{homeDemo.title}</h3>
        </div>

        <div className={styles.demoActions}>
          <a
            href={homeDemo.url}
            target="_blank"
            rel="noreferrer"
            className={styles.demoCta}
            data-cursor="Download"
          >
            Download the demo
            <ArrowUpRight />
          </a>
          <p className={styles.demoNote}>{homeDemo.note}</p>
        </div>
      </div>
    </section>
  );
}
