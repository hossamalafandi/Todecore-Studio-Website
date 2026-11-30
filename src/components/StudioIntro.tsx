import { useLayoutEffect, useRef } from "react";
import { site } from "../data/site";
import { media } from "../data/media";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./StudioIntro.module.css";

const studioDetail = media.studioDetail;
const founder = site.founder;

/**
 * A full introduction to the studio: position, philosophy, founder and the
 * facts that frame the practice, followed by one large architectural image.
 */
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

      gsap.from("[data-studio-detail]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-studio-details]",
          start: "top 88%",
          once: true,
        },
      });

      if (imageWrapRef.current && imageFrameRef.current && imageRef.current) {
        gsap.fromTo(
          imageFrameRef.current,
          { clipPath: "inset(0 12% 0 12%)" },
          {
            clipPath: "inset(0 0% 0 0)",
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

        <div className={styles.studioFoot} data-studio-details>
          <div className={styles.founder} data-studio-detail>
            <p className={styles.founderLabel}>{founder.role}</p>
            <p className={styles.founderName}>{founder.name}</p>
            <p className={styles.founderNote}>
              TODECORE is led by its founder, {founder.name}.
            </p>
          </div>

          <dl className={styles.facts} data-studio-detail>
            <div>
              <dt>Based</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt>Working</dt>
              <dd>{site.availability}</dd>
            </div>
            <div>
              <dt>Disciplines</dt>
              <dd>Architecture / Interiors / Visualization</dd>
            </div>
          </dl>
        </div>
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
