import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import styles from "./PageMasthead.module.css";

type PageMastheadProps = {
  eyebrow: string;
  range: string;
  title: string[];
  intro: string;
};

/** Shared opening block for the standalone pages. */
export function PageMasthead({
  eyebrow,
  range,
  title,
  intro,
}: PageMastheadProps) {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-page-line]", {
        yPercent: 112,
        duration: 1.05,
        stagger: 0.11,
        ease: "expo.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 92%",
          once: true,
        },
      });

      gsap.from("[data-page-intro]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.18,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section className={styles.masthead} ref={rootRef}>
      <div className={styles.topline}>
        <p className="section-index">{eyebrow}</p>
        <p className={styles.range}>{range}</p>
      </div>

      <div className={styles.grid}>
        <h1 className={styles.title} ref={headingRef}>
          {title.map((line) => (
            <span className={styles.line} key={line}>
              <span data-page-line>{line}</span>
            </span>
          ))}
        </h1>

        <p className={styles.intro} data-page-intro>
          {intro}
        </p>
      </div>
    </section>
  );
}
