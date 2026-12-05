import { useEffect, useRef, useState } from "react";
import { chapters } from "./chapters";

/**
 * Tracks which chapter owns the middle of the viewport. The hero has no
 * chapter, so the rail stays quiet until Studio.
 */
export function useActiveChapter(): string | null {
  const [active, setActive] = useState<string | null>(null);
  const frame = useRef(0);

  useEffect(() => {
    const measure = () => {
      const line = window.innerHeight * 0.42;
      let current: string | null = null;

      for (const chapter of chapters) {
        const element = document.getElementById(chapter.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= line) current = chapter.id;
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return active;
}
