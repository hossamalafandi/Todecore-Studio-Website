import { useLayoutEffect, useRef } from "react";
import { primaryCapabilities } from "../../data/site";
import { gsap } from "../../lib/motion";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ServicesScene.module.css";

const summaries = [
  "Buildings from the first idea through envelope, material and technical resolution.",
  "Interiors that continue the logic of the building: plan, light, joinery and texture.",
];

/**
 * Two disciplines in one pinned stage. The second scene wipes across the first
 * from the right, so the architecture and the interior share the screen for a
 * moment instead of replacing each other with a fade.
 */
export function ServicesScene() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);
  const firstTextRef = useRef<HTMLDivElement>(null);
  const secondTextRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from("[data-services-line]", {
        yPercent: 112,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: "[data-services-opening]",
          start: "top 72%",
          once: true,
        },
      });

      gsap.from("[data-services-copy]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-services-opening]",
          start: "top 65%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        if (!stageRef.current || !firstRef.current || !secondRef.current) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!counterRef.current) return;
              counterRef.current.textContent =
                self.progress < 0.5 ? "01 / 02" : "02 / 02";
            },
          },
        });

        timeline
          .fromTo(
            secondRef.current,
            { clipPath: "inset(0 0 0 100%)" },
            { clipPath: "inset(0 0 0 0%)", ease: "none", duration: 0.72 },
            0,
          )
          .fromTo(
            firstRef.current,
            { scale: 1 },
            { scale: 1.06, ease: "none", duration: 1 },
            0,
          )
          .to(
            firstTextRef.current,
            { autoAlpha: 0, y: -24, duration: 0.22, ease: "power2.out" },
            0.06,
          )
          .fromTo(
            secondTextRef.current,
            { autoAlpha: 0, y: 32 },
            { autoAlpha: 1, y: 0, duration: 0.26, ease: "power2.out" },
            0.42,
          );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          gsap.set([firstRef.current, secondRef.current], {
            clearProps: "clip-path,transform",
          });
        };
      });

      return () => mm.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section id="services" className={styles.services} ref={rootRef}>
      <div className={styles.opening} data-services-opening>
        <div className={styles.openingTop}>
          <p className="section-index">02 / Services</p>
          <p className={styles.note}>Architecture &amp; interiors at the core</p>
        </div>

        <h2 className={styles.openingTitle} data-cursor="Explore">
          <span className={styles.line}>
            <span className={styles.lineInner} data-services-line>
              One practice,
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineInner} data-services-line>
              two disciplines.
            </span>
          </span>
        </h2>

        <div className={styles.openingCopy} data-services-copy>
          <p>
            Architecture and interiors, with visualization, technical drawings and
            site coordination built into the work.
          </p>
          <span className={styles.openingScroll}>Scroll</span>
        </div>
      </div>

      <div className={styles.stage} ref={stageRef}>
        <div className={styles.stageHead}>
          <span ref={counterRef}>01 / 02</span>
        </div>

        {primaryCapabilities.map((capability, index) => {
          const isSecond = index === 1;
          return (
            <div
              key={capability.id}
              className={`${styles.layer} ${isSecond ? styles.layerSecond : ""}`}
              ref={isSecond ? secondRef : firstRef}
            >
              <div className={styles.media}>
                {capability.image && (
                  <ResponsiveImage
                    image={capability.image}
                    className={styles.image}
                    loading="lazy"
                  />
                )}
              </div>
              <div className={styles.scrim} aria-hidden="true" />

              <div className={styles.head}>
                <p className={styles.headIndex}>
                  0{index + 1} / {capability.title}
                </p>
                <p className={styles.headNote}>{summaries[index]}</p>
              </div>

              <div
                className={`${styles.foot} ${isSecond ? styles.footSecond : ""}`}
                ref={isSecond ? secondTextRef : firstTextRef}
              >
                <h3 className={styles.title} data-cursor="View">{capability.title}</h3>
                <ul className={styles.scope}>
                  {capability.scope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
