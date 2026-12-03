import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { site } from "../data/site";
import { media } from "../data/media";
import { gsap, prefersReducedMotion, scrollToHash, scrollToTop } from "../lib/motion";
import { ArrowUpRight } from "./Icons";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Contact.module.css";

export function Contact({
  index = "06 / Contact",
}: {
  index?: string;
} = {}) {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-contact-line]", {
        yPercent: 112,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-contact-copy]", {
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

      gsap.fromTo(
        imageRef.current,
        { scale: 1.04 },
        {
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, rootRef);

    return () => context.revert();
  }, []);

  const handleTop = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (document.getElementById("top")) {
      scrollToHash("#top");
      return;
    }
    scrollToTop(true);
  };

  return (
    <section id="contact" className={styles.section} ref={rootRef}>
      <div className={styles.media}>
        <div className={styles.imageWrap} ref={imageRef}>
          <ResponsiveImage
            image={media.contactScene}
            className={styles.image}
            loading="lazy"
          />
        </div>
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <div className={styles.topline}>
          <p className="section-index">{index}</p>
          <p className={styles.location}>
            {site.location} <span aria-hidden="true">/</span> {site.timezone}
          </p>
        </div>

        <div className={styles.main}>
          <h2 className={styles.heading} ref={headingRef}>
            <span className={styles.line}>
              <span data-contact-line>Start with</span>
            </span>
            <span className={styles.line}>
              <span data-contact-line>a conversation.</span>
            </span>
          </h2>

          <div className={styles.aside}>
            <p className={styles.copy} data-contact-copy>
              Tell us about the site, the brief, or the idea you are still shaping.
              We work with private clients, developers and design practices.
            </p>
            <p className={styles.hint} data-contact-copy>
              Include the location, approximate area and timeline if you have them.
            </p>

            <a
              href={`mailto:${site.email}?subject=Project%20enquiry%20—%20TODECORE`}
              className={styles.email}
              data-contact-copy
            >
              {site.email}
              <ArrowUpRight />
            </a>

            <p className={styles.audiences} data-contact-copy>
              Private clients <span>/</span> Developers <span>/</span> Design practices
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>Architecture &amp; design</p>
          <p>{site.availability}</p>
          <a href="#top" onClick={handleTop}>
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </section>
  );
}
