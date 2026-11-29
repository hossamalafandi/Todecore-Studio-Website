import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { navigation, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { lockScroll, scrollToHash } from "../lib/motion";
import { ArrowUpRight, Close, Menu } from "./Icons";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

const SECTION_IDS = navigation
  .map((item) => item.href.replace("#", ""))
  .filter((id) => id !== "contact");

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;

      // Keep the bar transparent for the whole opening/hero scene. The filled
      // state only starts once the hero has scrolled past the bar and the
      // site content is underneath it.
      const opening = document.getElementById("top");
      if (!opening) {
        setScrolled(window.scrollY > 24);
        return;
      }

      const barHeight = headerRef.current?.offsetHeight ?? 84;
      setScrolled(opening.getBoundingClientRect().bottom <= barHeight);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;
      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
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
      lockScroll(false);
      previous?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const mql = window.matchMedia("(min-width: 1001px)");
    const onChange = () => {
      if (mql.matches) setOpen(false);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [open]);

  const handleAnchor = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setOpen(false);
      window.setTimeout(() => scrollToHash(href), open ? 140 : 0);
    },
    [open],
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
        data-scrolled={scrolled}
      >
        <div className={styles.bar}>
          <a
            href="#top"
            className={styles.wordmark}
            onClick={(event) => handleAnchor(event, "#top")}
          >
            <Logo />
          </a>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul>
              {navigation.slice(0, 5).map((item) => {
                const id = item.href.replace("#", "");
                const isActive = active === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(event) => handleAnchor(event, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a
              href="#contact"
              className={styles.contactLink}
              onClick={(event) => handleAnchor(event, "#contact")}
            >
              Start a project
              <ArrowUpRight />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="site-menu"
          className={styles.overlay}
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-menu-title"
        >
          <h2 id="site-menu-title" className="sr-only">
            Site menu
          </h2>
          <div className={styles.overlayBar}>
            <Logo className={styles.overlayWordmark} />
            <button
              ref={closeRef}
              type="button"
              className={styles.closeButton}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <Close />
            </button>
          </div>

          <nav className={styles.mobileNav} aria-label="Primary mobile">
            <ul>
              {navigation.map((item, index) => (
                <li
                  key={item.href}
                  style={{ "--item-index": index } as CSSProperties}
                >
                  <a
                    href={item.href}
                    onClick={(event) => handleAnchor(event, item.href)}
                  >
                    <span className={styles.mobileIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.overlayFooter}>
            <a href={`mailto:${site.email}`} className={styles.overlayEmail}>
              {site.email}
            </a>
            <p className="meta">
              {site.location} / {site.availability}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
