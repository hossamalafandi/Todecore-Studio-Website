import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { heroSlides, site } from "../data/site";
import { Logo } from "../components/Logo";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { ArrowUpRight } from "../components/Icons";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./HeroLab.module.css";

type Variant = "type" | "spatial" | "film";

const VARIANTS: Array<{
  id: Variant;
  index: string;
  label: string;
  note: string;
}> = [
  {
    id: "type",
    index: "01",
    label: "Kinetic type",
    note: "The statement becomes the hero; architecture is seen through a moving aperture.",
  },
  {
    id: "spatial",
    index: "02",
    label: "Spatial gallery",
    note: "Three projects float in depth and follow the pointer.",
  },
  {
    id: "film",
    index: "03",
    label: "Cinematic film",
    note: "A slow full-bleed sequence with one line of type.",
  },
];

/**
 * Temporary comparison page for the three hero directions. Not linked from the
 * site; /hero-lab only. Real images and copy, rough interaction, no final polish.
 */
export function HeroLab() {
  usePageTitle("Hero lab — TODECORE");
  const [variant, setVariant] = useState<Variant>("type");
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const slide = heroSlides[active];
  const current = VARIANTS.find((item) => item.id === variant) ?? VARIANTS[0];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((value) => (value + 1) % heroSlides.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, [variant]);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      element.style.setProperty(
        "--mx",
        String((event.clientX - rect.left) / rect.width - 0.5),
      );
      element.style.setProperty(
        "--my",
        String((event.clientY - rect.top) / rect.height - 0.5),
      );
      element.style.setProperty("--px", `${event.clientX - rect.left}px`);
      element.style.setProperty("--py", `${event.clientY - rect.top}px`);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "1") setVariant("type");
      if (event.key === "2") setVariant("spatial");
      if (event.key === "3") setVariant("film");
    };

    element.addEventListener("pointermove", onMove);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      element.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <Link to="/" className={styles.brand} aria-label="Back to TODECORE">
          <Logo />
        </Link>

        <p className={styles.barTitle}>
          {current.index} — {current.label}
        </p>

        <nav className={styles.nav} aria-label="Hero directions">
          {VARIANTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.navButton} ${
                variant === item.id ? styles.navActive : ""
              }`}
              aria-pressed={variant === item.id}
              title={item.note}
              onClick={() => setVariant(item.id)}
            >
              <span>{item.index}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <Link to="/" className={styles.back}>
          Back to site
          <ArrowUpRight />
        </Link>
      </header>

      <div className={styles.stage} ref={stageRef} data-variant={variant}>
        {variant === "type" && (
          <div className={styles.typeStage}>
            <div className={styles.aperture} aria-hidden="true">
              <ResponsiveImage
                key={slide.id}
                image={slide.image}
                className={styles.apertureImage}
                loading="eager"
              />
              <span className={styles.apertureRing} />
            </div>

            <div className={styles.topline}>
              <p>Architecture &amp; design studio</p>
              <p>
                {site.location} <span aria-hidden="true">/</span>{" "}
                {site.availability}
              </p>
            </div>

            <h1
              className={styles.typeTitle}
              aria-label="Architecture at its core."
            >
              <span className={styles.typeLine} aria-hidden="true">
                Architecture
              </span>
              <span className={styles.typeLine} aria-hidden="true">
                at its core.
              </span>
            </h1>

            <div className={styles.typeBottom}>
              <p className={styles.caption}>
                {slide.title}
                <span>{slide.caption}</span>
              </p>
              <div className={styles.ticks} role="group" aria-label="Slides">
                {heroSlides.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.tick} ${
                      active === index ? styles.tickActive : ""
                    }`}
                    aria-label={`Show ${item.title}`}
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {variant === "spatial" && (
          <div className={styles.spatialStage}>
            <div className={styles.spatialGroup}>
              {heroSlides.map((item, index) => (
                <figure
                  key={item.id}
                  className={`${styles.plane} ${styles[`plane${index}`]}`}
                >
                  <ResponsiveImage
                    image={item.image}
                    className={styles.planeImage}
                    loading="eager"
                  />
                  <figcaption>
                    <span>{item.title}</span>
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className={styles.topline}>
              <p>Selected work</p>
              <p>2024–2026</p>
            </div>

            <h1
              className={styles.spatialTitle}
              aria-label="Architecture at its core."
            >
              Architecture
              <br />
              at its core.
            </h1>

            <div className={styles.spatialBottom}>
              <p>Hover and move the pointer</p>
              <p>01 / 02 / 03</p>
            </div>
          </div>
        )}

        {variant === "film" && (
          <div className={styles.filmStage}>
            <div className={styles.filmMedia} aria-hidden="true">
              {heroSlides.map((item, index) => (
                <div
                  key={item.id}
                  className={`${styles.filmSlide} ${
                    active === index ? styles.filmActive : ""
                  }`}
                >
                  <ResponsiveImage
                    image={item.image}
                    className={styles.filmImage}
                    loading="eager"
                  />
                </div>
              ))}
            </div>
            <div className={styles.filmScrim} aria-hidden="true" />

            <div className={styles.topline}>
              <p>Architecture &amp; design studio</p>
              <p>
                {site.location} <span aria-hidden="true">/</span>{" "}
                {site.availability}
              </p>
            </div>

            <div className={styles.filmContent}>
              <h1
                className={styles.filmTitle}
                aria-label="Architecture at its core."
              >
                Architecture
                <br />
                at its core.
              </h1>

              <div className={styles.filmBottom}>
                <p className={styles.caption}>
                  {slide.title}
                  <span>{slide.caption}</span>
                </p>
                <div className={styles.ticks} role="group" aria-label="Slides">
                  {heroSlides.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`${styles.tick} ${
                        active === index ? styles.tickActive : ""
                      }`}
                      aria-label={`Show ${item.title}`}
                      aria-pressed={active === index}
                      onClick={() => setActive(index)}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
