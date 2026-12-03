import { useLayoutEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/site";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { usePageTitle } from "../hooks/usePageTitle";
import { ArrowRight } from "./Icons";
import { ResponsiveImage } from "./ResponsiveImage";
import { NotFound } from "./NotFound";
import styles from "./ProjectPage.module.css";

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const rootRef = useRef<HTMLElement>(null);
  const project = projects.find((item) => item.id === slug);
  const projectId = project?.id;
  const index = project ? projects.findIndex((item) => item.id === project.id) : -1;
  const next = project ? projects[(index + 1) % projects.length] : null;

  usePageTitle(
    project ? `${project.title} — TODECORE Studio` : "Page not found — TODECORE Studio",
  );

  useLayoutEffect(() => {
    if (!projectId || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.from("[data-project-media]", {
        clipPath: "inset(9% 8% 9% 8%)",
        duration: 1.35,
        ease: "expo.inOut",
      });

      gsap.from("[data-project-line]", {
        yPercent: 110,
        duration: 1.05,
        ease: "expo.out",
        delay: 0.22,
      });

      gsap.from("[data-project-fade]", {
        y: 16,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.48,
      });

      gsap.from("[data-project-fact]", {
        y: 16,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-project-facts]",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from("[data-project-overview]", {
        y: 26,
        autoAlpha: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-project-overview]",
          start: "top 82%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-project-gallery]").forEach((item) => {
        gsap.from(item, {
          y: 42,
          autoAlpha: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => context.revert();
  }, [projectId]);

  if (!project || !next) return <NotFound />;

  return (
    <article
      ref={rootRef}
      className={styles.page}
      aria-labelledby="project-title"
    >
      <header id="top" className={styles.hero}>
        <div className={styles.media} data-project-media>
          <ResponsiveImage
            image={project.image}
            className={styles.image}
            loading="eager"
            fetchPriority="high"
          />
          <div className={styles.scrim} aria-hidden="true" />
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroTop} data-project-fade>
            <Link to="/projects" className={styles.back}>
              <span aria-hidden="true">←</span> All projects
            </Link>
            <p className={styles.index}>
              {project.index} / {String(projects.length).padStart(2, "0")}
            </p>
          </div>

          <div className={styles.titleBlock}>
            <p className={styles.subtitle} data-project-fade>
              {project.subtitle}
            </p>
            <h1 id="project-title" className={styles.title}>
              <span className={styles.titleMask}>
                <span className={styles.titleInner} data-project-line>
                  {project.title}
                </span>
              </span>
            </h1>
            <p className={styles.context} data-project-fade>
              {project.context}
            </p>
          </div>
        </div>
      </header>

      <section
        className={styles.facts}
        data-project-facts
        aria-label="Project facts"
      >
        <div data-project-fact>
          <span>Location</span>
          <p>{project.location}</p>
        </div>
        <div data-project-fact>
          <span>Year</span>
          <p>{project.year}</p>
        </div>
        <div data-project-fact>
          <span>Scope</span>
          <p>{project.scope.join(" / ")}</p>
        </div>
        <div data-project-fact>
          <span>Context</span>
          <p>{project.context}</p>
        </div>
      </section>

      <section className={styles.overview}>
        <p className="section-index">Overview</p>
        <div className={styles.overviewBody} data-project-overview>
          <h2 className={styles.overviewTitle}>{project.subtitle}</h2>
          <p className={styles.overviewText}>{project.description}</p>
        </div>
      </section>

      <section className={styles.gallery} aria-label={`${project.title} images`}>
        {project.gallery.map((image, imageIndex) => {
          const portrait = image.height > image.width;
          return (
            <figure
              key={`${image.src}-${imageIndex}`}
              className={`${styles.galleryItem} ${
                portrait ? styles.portrait : ""
              }`}
              data-project-gallery
            >
              <ResponsiveImage
                image={image}
                className={styles.galleryImage}
                loading="lazy"
              />
            </figure>
          );
        })}
      </section>

      <section className={styles.credits} aria-label="Project credits">
        <p className="section-index">Credits</p>
        <div className={styles.creditsBody}>
          <p>{project.context}</p>
          <p>TODECORE Studio</p>
        </div>
      </section>

      <Link
        to={`/work/${next.id}`}
        className={styles.next}
        aria-label={`Next project: ${next.title}`}
      >
        <div className={styles.nextMedia} aria-hidden="true">
          <ResponsiveImage
            image={next.image}
            className={styles.nextImage}
            loading="lazy"
          />
        </div>
        <div className={styles.nextContent}>
          <span className={styles.nextLabel}>Next project</span>
          <span className={styles.nextTitle}>{next.title}</span>
          <span className={styles.nextSubtitle}>{next.subtitle}</span>
          <ArrowRight />
        </div>
      </Link>
    </article>
  );
}
