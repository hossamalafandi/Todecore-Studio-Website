import { useLayoutEffect, useRef } from "react";
import { site } from "../../data/site";
import { media } from "../../data/media";
import { gsap } from "../../lib/motion";
import { ArrowUpRight } from "../../components/Icons";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ContactScene.module.css";

/**
 * Closing composition: the invitation at full scale over one night image, then
 * the oversized footer wordmark that follows it.
 */
export function ContactScene() {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from("[data-contact-line]", {
        yPercent: 112,
        duration: 1.15,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
          once: true,
        },
      });

      gsap.from("[data-contact-fade]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 55%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="contact" className={styles.contact} ref={rootRef}>
      <div className={styles.media} ref={mediaRef}>
        <ResponsiveImage
          image={media.contactScene}
          className={styles.image}
          loading="lazy"
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.top}>
        <p className="section-index">06 / Contact</p>
        <p className={styles.place}>
          {site.location} <span aria-hidden="true">/</span> {site.timezone}
        </p>
      </div>

      <div className={styles.main}>
        <h2 className={styles.title} data-cursor="Contact">
          <span className={styles.line}>
            <span className={styles.lineInner} data-contact-line>
              Start with
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineInner} data-contact-line>
              a conversation.
            </span>
          </span>
        </h2>

        <div className={styles.details}>
          <p className={styles.copy} data-contact-fade>
            Tell us about the site, the brief, or the idea you are still shaping.
            We work with private clients, developers and design practices.
          </p>

          <a
            href={`mailto:${site.email}`}
            className={styles.email}
            data-contact-fade
            data-cursor="Email"
          >
            {site.email}
            <ArrowUpRight />
          </a>

          <p className={styles.meta} data-contact-fade>
            Private clients / Developers / Design practices
          </p>
        </div>
      </div>

      <p className={styles.cue} aria-hidden="true">
        Keep scrolling
      </p>
    </section>
  );
}
