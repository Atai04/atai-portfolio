"use client";

import { RefObject, useEffect, useState } from "react";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Maps p in [a, b] to [0, 1] (clamped). */
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Fades in over [a, a+f] and out over [b-f, b]. */
export const windowed = (p: number, a: number, b: number, f = 0.03) =>
  Math.min(range(p, a, a + f), 1 - range(p, b - f, b));

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Scroll progress of an element.
 * - "pin": 0 when the element top hits the viewport top, 1 when its bottom hits the viewport bottom
 *   (use for tall sections with a sticky child).
 * - "view": 0 when the element enters from the bottom, 1 when it leaves at the top.
 * The value is smoothed with a small inertia for a cinematic feel.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement>,
  mode: "pin" | "view" = "pin",
  smoothing = 0.14
) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let current = -1;

    const target = () => {
      const el = ref.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (mode === "pin") {
        const total = r.height - vh;
        return total > 0 ? clamp01(-r.top / total) : 0;
      }
      return clamp01((vh - r.top) / (vh + r.height));
    };

    const tick = () => {
      const t = target();
      if (current < 0) current = t;
      current += (t - current) * smoothing;
      if (Math.abs(t - current) < 0.0004) current = t;
      setProgress((prev) => (Math.abs(prev - current) < 0.0002 ? prev : current));
      raf = current === t ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref, mode, smoothing]);

  return progress;
}
