import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { heroSlides, site } from "../data/site";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { scrollToHash } from "../lib/motion";
import { ArrowDown, Pause, Play } from "./Icons";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Hero.module.css";

export function Hero() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const transitionTimer = useRef<number | null>(null);

  const slide = heroSlides[active];
  const canAutoPlay = !reducedMotion && !paused && !hovering;

  useEffect(() => {
    if (!canAutoPlay) return;
    const interval = window.setInterval(() => {
      setPrevious(active);
      setActive((current) => (current + 1) % heroSlides.length);
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
      transitionTimer.current = window.setTimeout(() => setPrevious(null), 1300);
    }, 7000);
    return () => window.clearInterval(interval);
  }, [canAutoPlay, active]);

  useEffect(() => {
    const next = heroSlides[(active + 1) % heroSlides.length];
    const timer = window.setTimeout(() => {
      const image = new Image();
      image.referrerPolicy = "no-referrer";
      if (next.image.srcSet) image.srcset = next.image.srcSet;
      image.sizes = next.image.sizes ?? "100vw";
      image.src = next.image.src;
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    };
  }, []);

  const selectSlide = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
    setPaused(true);
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => setPrevious(null), 1300);
  };

  const handleScrollCue = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    scrollToHash(href);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setHovering(false);
    }
  };

  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-title"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={handleBlur}
    >
      <div className={styles.media} data-hero-media>
        {heroSlides.map((item, index) => {
          const isActive = active === index;
          const isPrevious = previous === index;
          if (!isActive && !isPrevious) return null;

          return (
            <div
              key={item.id}
              className={`${styles.slide} ${isActive ? styles.active : styles.leaving}`}
              aria-hidden={!isActive}
            >
              <ResponsiveImage
                image={item.image}
                className={styles.image}
                loading={isActive ? "eager" : "lazy"}
                fetchPriority={isActive ? "high" : "auto"}
              />
            </div>
          );
        })}
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <div className={styles.topline} data-hero-top>
          <p className={styles.kicker}>Architecture &amp; design studio</p>
          <p className={styles.location}>
            {site.location} <span aria-hidden="true">/</span> {site.availability}
          </p>
        </div>

        <div className={styles.main}>
          <h1
            id="hero-title"
            className={styles.title}
            aria-label="Architecture at its core."
          >
            <span className={styles.titleLine} aria-hidden="true">
              <span className={styles.titleLineInner} data-hero-line-inner>
                Architecture
              </span>
            </span>
            <span className={styles.titleLine} aria-hidden="true">
              <span className={styles.titleLineInner} data-hero-line-inner>
                at its core.
              </span>
            </span>
          </h1>

          <div className={styles.aside} data-hero-aside>
            <p className={styles.intro}>
              TODECORE is an architecture and design studio working across buildings,
              interiors and visualization, from the first sketch to the final detail.
            </p>
          </div>
        </div>

        <div className={styles.bottom} data-hero-bottom>
          <div className={styles.caption}>
            <span className={styles.captionIndex}>
              {String(active + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
            </span>
            <p className={styles.captionText}>
              {slide.title}
              <span>{slide.caption}</span>
            </p>
          </div>

          <a
            href="#work"
            className={styles.scrollCue}
            onClick={(event) => handleScrollCue(event, "#work")}
          >
            <span>Scroll to enter</span>
            <ArrowDown />
          </a>

          <div className={styles.controls}>
            {!reducedMotion && (
              <button
                type="button"
                className={styles.pause}
                aria-label={paused ? "Play image sequence" : "Pause image sequence"}
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
            )}

            <div
              className={styles.ticks}
              data-paused={!canAutoPlay}
              role="group"
              aria-label="Featured project images"
            >
              {heroSlides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.tick} ${active === index ? styles.tickActive : ""}`}
                  aria-label={`Show image ${String(index + 1).padStart(2, "0")}: ${item.title}, ${item.caption}`}
                  aria-pressed={active === index}
                  onClick={() => selectSlide(index)}
                >
                  <span className={styles.tickNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.tickLine} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
