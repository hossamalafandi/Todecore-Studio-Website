import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { ResponsiveImage } from "./ResponsiveImage";
import { media } from "../data/media";
import styles from "./StudioIntro.module.css";

const studioDetail = media.studioDetail;

export function StudioIntro() {
  const rootRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-studio-line]", {
        yPercent: 112,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: statementRef.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-studio-copy]", {
        y: 22,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statementRef.current,
          start: "top 76%",
          once: true,
        },
      });

      gsap.from("[data-studio-capability]", {
        y: 14,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-studio-capabilities]",
          start: "top 88%",
          once: true,
        },
      });

      if (imageWrapRef.current && imageFrameRef.current && imageRef.current) {
        gsap.fromTo(
          imageFrameRef.current,
          { clipPath: "inset(0 12% 0 12%)" },
          {
            clipPath: "inset(0 0% 0 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top 88%",
              end: "top 38%",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          imageRef.current,
          { yPercent: -6, scale: 1.07 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="studio" className={styles.section} ref={rootRef}>
      <div className={styles.top}>
        <div className={styles.headingRow}>
          <p className="section-index">01 / Studio</p>
          <p className={styles.scopeNote}>
            Architecture / Interiors / Visualization
            <br />
            Technical delivery
          </p>
        </div>

        <div className={styles.statementGrid}>
          <h2 className={styles.statement} ref={statementRef}>
            <span className={styles.line}>
              <span data-studio-line>The essential,</span>
            </span>
            <span className={styles.line}>
              <span data-studio-line>designed in full.</span>
            </span>
          </h2>

          <div className={styles.copy}>
            <p data-studio-copy>
              TODECORE is an architecture and design studio working across buildings,
              interiors and visualization. We develop each project from the first idea
              through technical resolution, keeping the architecture, the material
              palette and the experience of the space in one continuous line.
            </p>
            <p data-studio-copy>
              Our work is rooted in clarity: a strong spatial idea, a precise material
              language, and drawings that can be built.
            </p>
          </div>
        </div>

        <ul className={styles.capabilities} data-studio-capabilities>
          {[
            "Architectural design",
            "Interior design",
            "3D visualization",
            "Technical coordination",
          ].map((capability, index) => (
            <li key={capability} data-studio-capability>
              <span className={styles.capabilityIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>
              {capability}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.imageBlock} ref={imageWrapRef}>
        <div className={styles.imageFrame} ref={imageFrameRef}>
          <ResponsiveImage
            image={studioDetail}
            className={styles.image}
            loading="lazy"
          />
        </div>
        <div className={styles.imageMeta}>
          <span>Al-Rashed / facade detail</span>
          <span>Riyadh, 2024</span>
        </div>
      </div>
    </section>
  );
}
