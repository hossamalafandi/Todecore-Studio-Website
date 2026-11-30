import { useLayoutEffect, useRef } from "react";
import {
  primaryCapabilities,
  supportCapabilities,
} from "../data/site";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Services.module.css";

const mediaMeta = [
  { caption: "Al-Rashed / Riyadh", label: "Architecture" },
  { caption: "AB Residence / Hama", label: "Interiors" },
];

export function Services() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-services-line]", {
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

      gsap.from("[data-services-copy]", {
        y: 20,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from("[data-discipline-body]", {
        y: 26,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-disciplines]",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from("[data-support-item]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-support-list]",
          start: "top 86%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-discipline-image]").forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: image,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        return () => {};
      });

      return () => mm.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="services" className={styles.section} ref={rootRef}>
      <div className={styles.header}>
        <div className={styles.headingRow}>
          <p className="section-index">02 / Services</p>
          <p className={styles.range}>Architecture &amp; interiors at the core</p>
        </div>

        <div className={styles.headingGrid}>
          <h2 className={styles.heading} ref={headingRef}>
            <span className={styles.line}>
              <span data-services-line>One practice,</span>
            </span>
            <span className={styles.line}>
              <span data-services-line>two core disciplines.</span>
            </span>
          </h2>
          <p className={styles.intro} data-services-copy>
            Architecture and interiors are the center of the studio. Visualization,
            technical drawings and site coordination are built into that work, not
            added afterwards.
          </p>
        </div>
      </div>

      <div className={styles.disciplines} data-disciplines>
        {primaryCapabilities.map((capability, index) => (
          <article
            key={capability.id}
            className={`${styles.discipline} ${index % 2 === 1 ? styles.reverse : ""}`}
          >
            <div className={styles.mediaWrap}>
              <div className={styles.media}>
                <div className={styles.mediaInner} data-discipline-image>
                  {capability.image && (
                    <ResponsiveImage
                      image={capability.image}
                      className={styles.image}
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
              <div className={styles.mediaMeta}>
                <span>{mediaMeta[index].caption}</span>
                <span>{mediaMeta[index].label}</span>
              </div>
            </div>

            <div className={styles.body} data-discipline-body>
              <div className={styles.disciplineTop}>
                <span className={styles.disciplineIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.disciplineLabel}>{capability.title}</span>
              </div>
              <h3 className={styles.disciplineTitle}>{capability.title}</h3>
              <p className={styles.description}>{capability.description}</p>
              <ul className={styles.scope}>
                {capability.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.support}>
        <div className={styles.supportHeader}>
          <p className="section-index">Supporting capabilities</p>
          <p className={styles.supportIntro}>
            3D visualization and technical services that make the core work
            legible and buildable.
          </p>
        </div>

        <ul className={styles.supportList} data-support-list>
          {supportCapabilities.map((capability) => (
            <li key={capability.index} data-support-item>
              <span className={styles.supportIndex}>{capability.index}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
