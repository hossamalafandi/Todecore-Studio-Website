import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import styles from "./CustomCursor.module.css";

/**
 * Home-only cursor: a small dot that grows into a labelled disc over
 * interaction targets. Adapted from the Halden-style studio cursor, inverted
 * for the dark palette. Disabled on touch and with reduced motion.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = finePointer && !reducedMotion;
  const cursorRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const labelRef = useRef<string | null>(null);
  const visibleRef = useRef(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    let scrollFrame = 0;

    const applyTarget = (element: Element | null) => {
      const targetElement = element?.closest?.("[data-cursor]");
      const interactive = element?.closest?.("a, button");

      const next = targetElement
        ? targetElement.getAttribute("data-cursor")
        : interactive
          ? "Open"
          : null;

      if (next !== labelRef.current) {
        labelRef.current = next;
        setLabel(next);
      }
    };

    const tick = () => {
      const element = cursorRef.current;
      if (element) {
        current.current.x += (target.current.x - current.current.x) * 0.2;
        current.current.y += (target.current.y - current.current.y) * 0.2;
        element.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      target.current = { x: event.clientX, y: event.clientY };

      if (!visibleRef.current) {
        current.current = { ...target.current };
        visibleRef.current = true;
        setVisible(true);
      }

      applyTarget(event.target as Element | null);
    };

    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        applyTarget(
          document.elementFromPoint(
            current.current.x,
            current.current.y,
          ) as Element | null,
        );
      });
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={styles.cursor}
      data-visible={visible}
      data-active={label ? "true" : "false"}
      aria-hidden="true"
    >
      <span className={styles.label}>{label}</span>
    </div>
  );
}
