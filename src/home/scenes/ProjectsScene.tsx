import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../../data/site";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { lockScroll } from "../../lib/motion";
import { ArrowUpRight, Close } from "../../components/Icons";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import styles from "./ProjectsScene.module.css";

const LEFT = [0, 100 / 3, 200 / 3];
const RIGHT = [200 / 3, 100 / 3, 0];

/**
 * The projects chapter as an editorial column index. Each column reveals its
 * project image on hover/focus; opening a column expands the image to the full
 * frame and shows the project's story.
 */
export function ProjectsScene() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const isMobile = useMediaQuery("(max-width: 900px)");
  const open = isMobile ? null : expanded;
  const active = open !== null ? projects[open] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const navigate = useNavigate();

  const closeStory = useCallback(() => {
    const index = expanded;
    setExpanded(null);
    if (index !== null) {
      requestAnimationFrame(() => columnRefs.current[index]?.focus());
    }
  }, [expanded]);

  useEffect(() => {
    if (open === null) return;

    document.body.classList.add("project-open");
    lockScroll(true);
    closeRef.current?.focus();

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
      lockScroll(false);
    };
  }, [open, closeStory]);

  const clipFor = (index: number) => {
    if (open === index) return "inset(0% 0% 0% 0%)";
    if (open !== null) {
      return `inset(100% ${RIGHT[index]}% 0% ${LEFT[index]}%)`;
    }
    if (hovered === index) {
      return `inset(0% ${RIGHT[index]}% 0% ${LEFT[index]}%)`;
    }
    return `inset(100% ${RIGHT[index]}% 0% ${LEFT[index]}%)`;
  };

  return (
    <section id="projects" className={styles.projects}>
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
          <h2 className={styles.title}>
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
                onClick={() => {
                  if (isMobile) {
                    navigate(`/work/${project.id}`);
                    return;
                  }
                  setExpanded(index);
                }}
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

        {active && (
          <div
            className={styles.story}
            ref={storyRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`story-title-${active.id}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeStory();
            }}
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
                {active.location} / {active.year} / {active.scope.join(" / ")}
              </p>
              <p className={styles.storyDescription}>{active.description}</p>
              <Link
                to={`/work/${active.id}`}
                className={styles.storyCta}
              >
                View project
                <ArrowUpRight />
              </Link>
            </div>

            <p className={styles.storyHint} aria-hidden="true">
              Click anywhere to exit
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
