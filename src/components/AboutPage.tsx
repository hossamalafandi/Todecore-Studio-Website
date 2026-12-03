import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { usePageTitle } from "../hooks/usePageTitle";
import { Approach } from "./Approach";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import styles from "./AboutPage.module.css";

/**
 * About us: the practice in one page - method, experience and contact.
 * The studio identity itself lives on /studio.
 */
export function AboutPage() {
  usePageTitle("About us — TODECORE Studio");
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-about-line]", {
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

      gsap.from("[data-about-copy]", {
        y: 20,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <section className={styles.lead} ref={rootRef}>
        <div className={styles.headingRow}>
          <p className="section-index">01 / About us</p>
          <p className={styles.range}>Practice / Method / Experience</p>
        </div>

        <div className={styles.headingGrid}>
          <h1 className={styles.heading} ref={headingRef}>
            <span className={styles.line}>
              <span data-about-line>A studio for</span>
            </span>
            <span className={styles.line}>
              <span data-about-line>architecture</span>
            </span>
            <span className={styles.line}>
              <span data-about-line>and design.</span>
            </span>
          </h1>

          <div className={styles.copy}>
            <p data-about-copy>
              TODECORE works across buildings, interiors and visualization.
            </p>
            <p data-about-copy>The method and the tools behind the work.</p>
          </div>
        </div>
      </section>

      <Approach index="02 / Method" />
      <Experience index="03 / Experience" />
      <Contact index="04 / Contact" />
    </>
  );
}
