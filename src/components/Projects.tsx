import {
  useLayoutEffect,
  useRef,
  type MouseEvent,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { projects } from "../data/site";
import { gsap, prefersReducedMotion, scrollToHash } from "../lib/motion";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Projects.module.css";

export function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";
  const contactHref = onHome ? "#contact" : `${import.meta.env.BASE_URL}#contact`;

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-projects-line]", {
        yPercent: 112,
        duration: 1.05,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-projects-copy]", {
        y: 20,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        const progress = progressRef.current;
        if (!viewport || !track) return;

        viewport.classList.add(styles.horizontal);

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: viewport,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) {
                progress.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        const panels = gsap.utils.toArray<HTMLElement>("[data-project-panel]");
        panels.forEach((panel) => {
          const image = panel.querySelector<HTMLElement>("[data-project-image]");
          if (!image) return;
          gsap.fromTo(
            image,
            { xPercent: -4, scale: 1.09 },
            {
              xPercent: 4,
              scale: 1.09,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        return () => {
          viewport.classList.remove(styles.horizontal);
          gsap.set(track, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  const handleIndex = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    if (document.getElementById("contact")) {
      scrollToHash("#contact");
      return;
    }

    navigate("/#contact");
  };

  return (
    <section id="projects" className={styles.section} ref={rootRef}>
      <div className={styles.header}>
        <div className={styles.headingRow}>
          <p className="section-index">03 / Selected projects</p>
          <p className={styles.range}>Projects / 2024–2026</p>
        </div>

        <div className={styles.headingGrid}>
          <h2 className={styles.heading} ref={headingRef}>
            <span className={styles.line}>
              <span data-projects-line>Selected</span>
            </span>
            <span className={styles.line}>
              <span data-projects-line>projects.</span>
            </span>
          </h2>

          <div className={styles.headerCopy}>
            <p data-projects-copy>
              A working archive of built, academic and independent projects. Credits
              and scope are noted on each project.
            </p>
            <p className={styles.scrollHint} data-projects-copy>
              <span>Scroll to move through the projects</span>
              <ArrowRight />
            </p>
          </div>
        </div>
      </div>

      <div className={styles.galleryViewport} ref={viewportRef} data-work-viewport>
        <div className={styles.track} ref={trackRef}>
          {projects.map((project) => (
            <article
              key={project.id}
              className={styles.panel}
              data-project-panel
              aria-labelledby={`project-${project.id}`}
            >
              <div className={styles.panelMedia}>
                <div className={styles.imageWrap} data-project-image>
                  <ResponsiveImage
                    image={project.image}
                    className={styles.image}
                    loading="lazy"
                  />
                </div>
                <div className={styles.panelScrim} aria-hidden="true" />
                <span className={styles.panelIndex}>{project.index}</span>
                <div className={styles.panelTitleBlock}>
                  <p className={styles.panelSubtitle}>{project.subtitle}</p>
                  <h3 id={`project-${project.id}`} className={styles.panelTitle}>
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className={styles.metaPanel}>
                <p className={styles.context}>{project.context}</p>
                <div className={styles.metaTop}>
                  <span>{project.location}</span>
                  <span>{project.year}</span>
                </div>
                <dl className={styles.details}>
                  <div>
                    <dt>Scope</dt>
                    <dd>{project.scope.join(" / ")}</dd>
                  </div>
                </dl>
                <p className={styles.description}>{project.description}</p>
                <span className={styles.panelCta}>
                  View project
                  <ArrowUpRight />
                </span>
              </div>

              <Link
                to={`/work/${project.id}`}
                className={styles.panelLink}
                aria-label={`View the ${project.title} project`}
              />
            </article>
          ))}
        </div>

        <div className={styles.progress} aria-hidden="true">
          <span className={styles.progressTrack} />
          <span className={styles.progressFill} ref={progressRef} />
        </div>
      </div>

      <div className={styles.archiveFooter}>
        <p>Built, academic and independent work in one archive.</p>
        <a href={contactHref} className="text-link" onClick={handleIndex}>
          Discuss a project
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
