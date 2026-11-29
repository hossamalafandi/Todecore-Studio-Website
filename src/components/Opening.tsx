import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/motion";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import styles from "./Opening.module.css";

/** How long the opening is pinned, in viewport heights. */
const PIN_LENGTH = "+=440%";
/** Scroll progress at which the quote dissolves and the hero takes over. */
const REVEAL_PROGRESS = 0.74;

type OpeningProps = {
  /** Fires when the hero begins to appear, so the fixed header can mount. */
  onReveal?: (revealed: boolean) => void;
};

/**
 * The first screen: the quote intro and the hero share one pinned stage.
 * Scrolling plays the quote, then dissolves the intro in place to reveal the
 * hero underneath — the page never scrolls down to a separate hero section.
 */
export function Opening({ onReveal }: OpeningProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = rootRef.current;
    if (!root) return;

    const notify = (revealed: boolean) => {
      if (revealed === revealedRef.current) return;
      revealedRef.current = revealed;
      onReveal?.(revealed);
    };

    const context = gsap.context(() => {
      const intro = root.querySelector<HTMLElement>("[data-intro]");
      const logoStage = root.querySelector<HTMLElement>("[data-intro-logo]");
      const lines = gsap.utils.toArray<HTMLElement>("[data-intro-line]", root);
      const lineInners = gsap.utils.toArray<HTMLElement>(
        "[data-intro-line-inner]",
        root,
      );

      const heroMedia = root.querySelector<HTMLElement>("[data-hero-media]");
      const heroTop = root.querySelector<HTMLElement>("[data-hero-top]");
      const heroAside = root.querySelector<HTMLElement>("[data-hero-aside]");
      const heroBottom = root.querySelector<HTMLElement>("[data-hero-bottom]");
      const heroLines = gsap.utils.toArray<HTMLElement>(
        "[data-hero-line-inner]",
        root,
      );

      gsap.set(lines, { opacity: 0 });
      gsap.set(lineInners, { yPercent: 112 });

      gsap.set(heroMedia, { clipPath: "inset(10% 12% 12% 12%)" });
      gsap.set(heroLines, { yPercent: 112 });
      gsap.set(heroTop, { autoAlpha: 0, y: 14 });
      gsap.set(heroAside, { autoAlpha: 0, y: 18 });
      gsap.set(heroBottom, { autoAlpha: 0, y: 12 });

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: PIN_LENGTH,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.eventCallback("onUpdate", () => {
        notify(timeline.progress() >= REVEAL_PROGRESS);
      });

      timeline
        // Logo recedes as the quote begins.
        .to(
          logoStage,
          { opacity: 0, yPercent: -4, duration: 0.4, ease: "power2.inOut" },
          0.1,
        )
        // "Real artists"
        .to(lines[0], { opacity: 1, duration: 0.25 }, 0.35)
        .to(
          lineInners[0],
          { yPercent: 0, duration: 0.8, ease: "power3.out" },
          0.35,
        )
        .to(
          lineInners[0],
          { yPercent: -112, duration: 0.55, ease: "power2.in" },
          1.2,
        )
        .to(lines[0], { opacity: 0, duration: 0.2 }, 1.45)
        // "in the name"
        .to(lines[1], { opacity: 1, duration: 0.25 }, 1.5)
        .to(
          lineInners[1],
          { yPercent: 0, duration: 0.8, ease: "power3.out" },
          1.5,
        )
        .to(
          lineInners[1],
          { yPercent: -112, duration: 0.55, ease: "power2.in" },
          2.35,
        )
        .to(lines[1], { opacity: 0, duration: 0.2 }, 2.6)
        // "of architecture" — hold, then leave upward while the screen is
        // still black, so the quote never overlaps the hero headline.
        .to(lines[2], { opacity: 1, duration: 0.25 }, 2.65)
        .to(
          lineInners[2],
          { yPercent: 0, duration: 0.8, ease: "power3.out" },
          2.65,
        )
        .to(
          lineInners[2],
          { yPercent: -110, duration: 0.5, ease: "power2.in" },
          3.55,
        )
        .to(lines[2], { opacity: 0, duration: 0.2 }, 3.9)
        // The black intro layer dissolves, and the hero is revealed in place.
        .to(
          intro,
          { opacity: 0, scale: 1.04, duration: 0.65, ease: "power2.inOut" },
          4,
        )
        .to(
          heroMedia,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
          },
          4.05,
        )
        .to(
          heroLines,
          { yPercent: 0, duration: 0.95, stagger: 0.1, ease: "expo.out" },
          4.15,
        )
        .to(heroTop, { autoAlpha: 1, y: 0, duration: 0.7 }, 4.2)
        .to(heroAside, { autoAlpha: 1, y: 0, duration: 0.8 }, 4.3)
        .to(heroBottom, { autoAlpha: 1, y: 0, duration: 0.8 }, 4.35)
        // Breathe at the end of the pin.
        .to({}, { duration: 0.5 }, 5.2);

      const trigger = timeline.scrollTrigger;
      if (trigger) notify(timeline.progress() >= REVEAL_PROGRESS);
    }, rootRef);

    return () => {
      context.revert();
      notify(false);
    };
  }, [onReveal]);

  return (
    <div id="top" ref={rootRef} className={styles.opening}>
      <Intro />
      <Hero />
    </div>
  );
}
