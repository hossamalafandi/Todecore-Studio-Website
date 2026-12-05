import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../../data/site";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { gsap, lockScroll } from "../../lib/motion";
import { ArrowUpRight, Close } from "../../components/Icons";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ProjectsScene.module.css";

const LEFT = [0, 100 / 3, 200 / 3];
const RIGHT = [200 / 3, 100 / 3, 0];

type Morph = {
  top: number;
  right: number;
  bottom: number;
  left: number;
  offset: number;
};

/**
 * The projects chapter as a full-screen editorial column index. The opened
 * project is a fixed viewport overlay that morphs out of the clicked column and
 * back into it, so it is never trapped inside the section.
 */
export function ProjectsScene() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [morph, setMorph] = useState<Morph | null>(null);
  const isMobile = useMediaQuery("(max-width: 900px)");
  const open = isMobile ? null : expanded;
  const active = open !== null ? projects[open] : null;
  const sectionRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const storyImageRef = useRef<HTMLDivElement>(null);
  const storyContentRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const columnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closingRef = useRef(false);
  const navigate = useNavigate();

  const measureColumn = (index: number): Morph | null => {
    const section = sectionRef.current;
    const column = columnRefs.current[index];
    if (!section || !column) return null;

    const sectionRect = section.getBoundingClientRect();
    const columnRect = column.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;

    return {
      top: Math.max(0, columnRect.top),
      right: Math.max(0, viewportWidth - columnRect.right),
      bottom: Math.max(0, viewportHeight - Math.min(viewportHeight, columnRect.bottom)),
      left: Math.max(0, columnRect.left),
      offset: sectionRect.top,
    };
  };

  const openStory = (index: number) => {
    if (isMobile) {
      navigate(`/work/${projects[index].id}`);
      return;
    }

    const next = measureColumn(index);
    if (!next) return;

    closingRef.current = false;
    setHovered(index);
    setMorph(next);
    setExpanded(index);
  };

  const closeStory = useCallback(() => {
    if (open === null || !morph || closingRef.current) return;

    const element = storyRef.current;
    const image = storyImageRef.current;
    const content = storyContentRef.current;
    const index = open;

    if (!element || !image) {
      setExpanded(null);
      setMorph(null);
      return;
    }

    closingRef.current = true;

    const timeline = gsap.timeline({
      onComplete: () => {
        setExpanded(null);
        setMorph(null);
        closingRef.current = false;
        requestAnimationFrame(() =>
          columnRefs.current[index]?.focus({ preventScroll: true }),
        );
      },
    });

    if (content) {
      timeline.to(content, { autoAlpha: 0, duration: 0.2 }, 0);
    }

    timeline
      .to(
        element,
        {
          clipPath: `inset(${morph.top}px ${morph.right}px ${morph.bottom}px ${morph.left}px)`,
          duration: 0.85,
          ease: "expo.inOut",
        },
        0.1,
      )
      .to(
        image,
        {
          y: morph.offset,
          duration: 0.85,
          ease: "expo.inOut",
        },
        0.1,
      );
  }, [morph, open]);

  useLayoutEffect(() => {
    if (open === null || !morph || !storyRef.current) return;

    const element = storyRef.current;
    const image = storyImageRef.current;
    const content = storyContentRef.current;

    gsap.set(element, {
      clipPath: `inset(${morph.top}px ${morph.right}px ${morph.bottom}px ${morph.left}px)`,
    });
    if (image) gsap.set(image, { y: morph.offset });
    if (content) gsap.set(content, { autoAlpha: 0 });

    const timeline = gsap.timeline();

    timeline
      .to(
        element,
        {
          clipPath: "inset(0px 0px 0px 0px)",
          duration: 1,
          ease: "expo.inOut",
        },
        0,
      )
      .to(image, { y: 0, duration: 1, ease: "expo.inOut" }, 0)
      .to(content, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.58);

    return () => {
      timeline.kill();
    };
  }, [open, morph]);

  useEffect(() => {
    if (open === null) return;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty(
      "--scrollbar-comp",
      `${scrollbarWidth}px`,
    );
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    document.body.classList.add("project-open");
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeStory();
        return;
      }

      if (event.key !== "Tab" || !storyRef.current) return;
      const focusable = Array.from(
        storyRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("project-open");
      document.body.style.paddingRight = "";
      document.documentElement.style.removeProperty("--scrollbar-comp");
      lockScroll(false);
    };
  }, [open, closeStory]);

  const clipFor = (index: number) => {
    if (open !== null) {
      return hovered === index
        ? `inset(0% ${RIGHT[index]}% 0% ${LEFT[index]}%)`
        : `inset(100% ${RIGHT[index]}% 0% ${LEFT[index]}%)`;
    }
    if (hovered === index) {
      return `inset(0% ${RIGHT[index]}% 0% ${LEFT[index]}%)`;
    }
    return `inset(100% ${RIGHT[index]}% 0% ${LEFT[index]}%)`;
  };

  return (
    <section id="projects" className={styles.projects} ref={sectionRef}>
      <div className={`${styles.frame} ${open !== null ? styles.frameOpen : ""}`}>
        <div className={styles.layers} aria-hidden="true">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`${styles.layer} ${open === index ? styles.layerOpen : ""}`}
              style={{ clipPath: clipFor(index) }}
            >
              <ResponsiveImage
                image={project.image}
                className={styles.layerImage}
                loading="lazy"
              />
              <div className={styles.layerScrim} />
            </div>
          ))}
        </div>

        <div className={styles.head}>
          <p className="section-index">03 / Selected projects</p>
          <p className={styles.range}>Projects / 2024–2026</p>
        </div>

        <div className={styles.lead}>
          <h2 className={styles.title} data-cursor="Projects">
            Selected
            <br />
            projects.
          </h2>
          <p className={styles.intro}>
            {isMobile
              ? "Built, academic and independent work. Tap a project to open it."
              : "Built, academic and independent work. Hover to reveal a project; open it for the full story."}
          </p>
        </div>

        <div
          className={`${styles.columns} ${open !== null ? styles.columnsHidden : ""}`}
          aria-hidden={open !== null}
        >
          {projects.map((project, index) => {
            const isActive = hovered === index && open === null;
            return (
              <button
                key={project.id}
                ref={(element) => {
                  columnRefs.current[index] = element;
                }}
                type="button"
                className={`${styles.column} ${isActive ? styles.columnActive : ""}`}
                data-cursor="View"
                aria-expanded={isMobile ? undefined : open === index}
                tabIndex={open !== null ? -1 : 0}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() =>
                  setHovered((value) => (value === index ? null : value))
                }
                onFocus={() => setHovered(index)}
                onBlur={() =>
                  setHovered((value) => (value === index ? null : value))
                }
                onClick={() => openStory(index)}
              >
                <span className={styles.columnImageWrap} aria-hidden="true">
                  <ResponsiveImage
                    image={project.image}
                    className={styles.columnImage}
                    loading="lazy"
                  />
                  <span className={styles.columnScrim} />
                </span>

                <span className={styles.columnBottom}>
                  <span className={styles.columnSub}>
                    {project.index} / {project.subtitle}
                    <span className={styles.columnArrow} aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </span>
                  <span className={styles.columnTitle}>{project.title}</span>
                  <span className="sr-only">
                    {isMobile ? "Open project" : "Open project story"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {open !== null &&
        active &&
        morph &&
        createPortal(
          <div
            className={styles.story}
            ref={storyRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`story-title-${active.id}`}
            data-cursor="Exit"
            style={{
              clipPath: `inset(${morph.top}px ${morph.right}px ${morph.bottom}px ${morph.left}px)`,
            }}
            onClick={(event) => {
              if (
                (event.target as Element).closest("[data-story-content]")
              ) {
                return;
              }
              closeStory();
            }}
          >
            <div
              className={styles.storyImage}
              ref={storyImageRef}
              style={{ transform: `translateY(${morph.offset}px)` }}
              aria-hidden="true"
            >
              <ResponsiveImage
                image={active.image}
                className={styles.storyImageAsset}
                loading="eager"
              />
            </div>
            <div className={styles.storyScrim} aria-hidden="true" />

            <div
              className={styles.storyContent}
              ref={storyContentRef}
              data-story-content
            >
              <div className={styles.storyTop}>
                <p className={styles.storyIndex}>
                  {active.index} / {active.subtitle}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  className={styles.close}
                  onClick={closeStory}
                  aria-label="Exit project story"
                  data-cursor="Exit"
                >
                  <span>Exit</span>
                  <Close />
                </button>
              </div>

              <div className={styles.storyBody}>
                <p className={styles.storyContext}>{active.context}</p>
                <h3
                  id={`story-title-${active.id}`}
                  className={styles.storyTitle}
                >
                  {active.title}
                </h3>
                <p className={styles.storyMeta}>
                  {active.location} / {active.year} /{" "}
                  {active.scope.join(" / ")}
                </p>
                <p className={styles.storyDescription}>{active.description}</p>
                <Link
                  to={`/work/${active.id}`}
                  className={styles.storyCta}
                  data-cursor="View"
                >
                  View project
                  <ArrowUpRight />
                </Link>
              </div>

              <p className={styles.storyHint} aria-hidden="true">
                Click anywhere to exit
              </p>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
