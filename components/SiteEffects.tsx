"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight, site-wide progressive enhancements:
 *  - Scroll reveal for any element with `.reveal`. Content is visible without JS;
 *    hidden state only applies once `html.js-reveal` is set here.
 *  - Pointer-following glow for any element with `.spotlight`.
 */
export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pending = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));

    const show = (el: Element) => el.classList.add("is-visible");

    if (reduce || !("IntersectionObserver" in window)) {
      pending.forEach(show);
      return;
    }

    // Reveal anything that is (or is about to be) on screen.
    const sweep = () => {
      const limit = window.innerHeight * 0.95;
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < limit && r.bottom > 0) {
          show(el);
          return false;
        }
        return true;
      });
      if (!pending.length) window.removeEventListener("scroll", onScroll);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        sweep();
      });
    };

    // Mark visible items before enabling the hidden state so nothing on screen flashes.
    sweep();
    root.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
            pending = pending.filter((el) => el !== entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    pending.forEach((el) => io.observe(el));

    // Fallback in case observer callbacks are throttled (e.g. background tabs, some webviews).
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
