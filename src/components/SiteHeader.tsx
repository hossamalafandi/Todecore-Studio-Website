import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { navigation, site } from "../data/site";
import { lockScroll, scrollToHash } from "../lib/motion";
import { ArrowUpRight, Close, Menu } from "./Icons";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

const base = import.meta.env.BASE_URL;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";
  const onProject = location.pathname.startsWith("/work/");
  const activePath = onProject ? "/projects" : location.pathname;

  const updateScrolled = useCallback(() => {
    // The bar stays transparent while the page hero is under it. Once the
    // hero has scrolled past, the filled state appears over the site content.
    const top = document.getElementById("top");
    if (!top) {
      setScrolled(window.scrollY > 24);
      return;
    }

    const barHeight = headerRef.current?.offsetHeight ?? 84;
    setScrolled(top.getBoundingClientRect().bottom <= barHeight);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateScrolled();
      });
    };

    const initialFrame = requestAnimationFrame(updateScrolled);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(initialFrame);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [updateScrolled]);

  useEffect(() => {
    const frame = requestAnimationFrame(updateScrolled);
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, updateScrolled]);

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

  const handleContact = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setOpen(false);

      if (document.getElementById("contact")) {
        scrollToHash("#contact");
        return;
      }

      navigate("/#contact");
    },
    [navigate],
  );

  const handleWordmark = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (!onHome) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setOpen(false);
      scrollToHash("#top");
    },
    [onHome],
  );

  const handleNav = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, to: string) => {
      setOpen(false);
      if (to !== "/" || !onHome) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      scrollToHash("#top");
    },
    [onHome],
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
        data-scrolled={scrolled}
      >
        <div className={styles.bar}>
          <Link to="/" className={styles.wordmark} onClick={handleWordmark}>
            <Logo />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul>
              {navigation.map((item) => {
                const isActive = activePath === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => handleNav(event, item.to)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a
              href={onHome ? "#contact" : `${base}#contact`}
              className={styles.contactLink}
              onClick={handleContact}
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
                  key={item.to}
                  style={{ "--item-index": index } as CSSProperties}
                >
                  <Link to={item.to} onClick={(event) => handleNav(event, item.to)}>
                    <span className={styles.mobileIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </Link>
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
