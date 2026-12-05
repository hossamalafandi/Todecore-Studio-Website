import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useNavigate, Link } from "react-router-dom";
import { projects } from "../../data/site";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { gsap, ScrollTrigger } from "../../lib/motion";
import { useInView } from "../lib/useInView";
import { useWebGL } from "../lib/useWebGL";
import { ArrowUpRight } from "../../components/Icons";
import { ProjectsFallback } from "./ProjectsFallback";
import styles from "./ProjectsScene.module.css";

const ProjectRoom = lazy(() => import("../three/ProjectRoom"));

/**
 * The project chapter: a pin holds the room while the visitor drags through
 * the frames. Phones, reduced motion and no-WebGL get the archive fallback.
 */
export function ProjectsScene() {
  const [active, setActive] = useState(0);
  const [stageVisible, setStageVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 900px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const webgl = useWebGL();
  const inView = useInView(sectionRef);
  const navigate = useNavigate();

  const enabled = desktop && !reducedMotion && webgl;
  const project = projects[active];

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setStageVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  const open = useCallback(
    (index: number) => {
      navigate(`/work/${projects[index].id}`);
    },
    [navigate],
  );

  useLayoutEffect(() => {
    if (!enabled) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: stageRef.current,
        start: "top top",
        end: "+=110%",
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [enabled]);

  if (!enabled) {
    return (
      <section id="projects" className={styles.projects} ref={sectionRef}>
        <ProjectsFallback />
      </section>
    );
  }

  return (
    <section id="projects" className={styles.projects} ref={sectionRef}>
      <div className={styles.stage} ref={stageRef}>
        <p className={styles.ghost} aria-hidden="true">
          Selected
          <br />
          projects.
        </p>

        {inView && (
          <div className={styles.canvasWrap} aria-hidden="true">
            <Suspense fallback={null}>
              <ProjectRoom
                active={active}
                onActive={setActive}
                onOpen={open}
                paused={!stageVisible}
              />
            </Suspense>
          </div>
        )}

        <div className={styles.overlay}>
          <div className={styles.top}>
            <p className="section-index">03 / Selected projects</p>
            <p className={styles.range}>Projects / 2024–2026</p>
          </div>

          <div className={styles.band}>
            <div className={styles.caption} aria-live="polite">
              <p className={styles.context}>{project.context}</p>
              <h2 className={styles.title}>{project.title}</h2>
              <p className={styles.meta}>
                {project.subtitle} / {project.location} / {project.year}
              </p>
            </div>

            <p className={styles.description}>{project.description}</p>

            <div className={styles.bandRight}>
              <Link to={`/work/${project.id}`} className={styles.cta}>
                View project
                <ArrowUpRight />
              </Link>

              <div className={styles.controls}>
                <p className={styles.hint}>Drag to explore</p>
                <div
                  className={styles.dots}
                  role="group"
                  aria-label="Projects"
                  onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") {
                      event.preventDefault();
                      setActive((value) => Math.max(0, value - 1));
                    }
                    if (event.key === "ArrowRight") {
                      event.preventDefault();
                      setActive((value) =>
                        Math.min(projects.length - 1, value + 1),
                      );
                    }
                  }}
                >
                  {projects.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      className={index === active ? styles.dotActive : undefined}
                      aria-label={`Show project ${item.index}: ${item.title}`}
                      aria-pressed={index === active}
                      onClick={() => setActive(index)}
                    >
                      {item.index}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
