"use client";

import { useEffect, useRef, type ReactNode } from "react";

const welcome = () => matchMedia("(prefers-reduced-motion: no-preference)").matches;
const part = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));
const ease = (v: number) => 1 - (1 - v) ** 2;

/**
 * Entrance motion for [data-r] elements. The page arrives with everything visible; only once this runs
 * are the elements still below the screen set to "wait", and each one is released a single time.
 */
export function Reveals() {
  useEffect(() => {
    if (!welcome()) return;
    const items = document.querySelectorAll<HTMLElement>("[data-r]");
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // the first report arrives for every element; only those fully below the screen have to wait
          const waiting = e.target.hasAttribute("data-state");
          if (!waiting && e.boundingClientRect.top > innerHeight) {
            e.target.setAttribute("data-state", "wait");
            continue;
          }
          // anything already scrolled past is released too, so a jump never leaves a gap behind
          if (waiting && !e.isIntersecting && e.boundingClientRect.top > 0) continue;
          if (waiting) e.target.setAttribute("data-state", "in");
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((el) => seen.observe(el));
    return () => {
      seen.disconnect();
      items.forEach((el) => el.removeAttribute("data-state"));
    };
  }, []);
  return null;
}

/** Calls `set` with how far the element has travelled up the screen, and only ever forwards. */
function useTravel(progress: (box: DOMRect, screen: number) => number, set: (el: HTMLElement, v: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !welcome()) return;
    let furthest = -1;
    let frame = 0;
    const read = () => {
      frame = 0;
      const v = Math.min(1, Math.max(0, progress(el.getBoundingClientRect(), innerHeight)));
      if (v <= furthest) return;
      furthest = v;
      set(el, v);
      if (v === 1) stop();
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    const stop = () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return stop;
    // both functions are constants of this file
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

// 0 when the top edge enters the screen, 1 when the bottom edge does
const entering = (box: DOMRect, screen: number) => (screen - box.top) / box.height;
function openWindow(el: HTMLElement, v: number) {
  const text = part(v, 0.56, 0.78);
  el.style.setProperty("--open", `${ease(part(v, 0.22, 0.66))}`);
  el.style.setProperty("--settle", `${part(v, 0.2, 0.9)}`);
  el.style.setProperty("--text-in", `${ease(text)}`);
}

/** Photo that opens from a framed window to the full screen as the page scrolls. `id` lands on the open photo. */
export function Open({ id, photo, children }: { id: string; photo: ReactNode; children: ReactNode }) {
  const ref = useTravel(entering, openWindow);
  return (
    <div className="open" ref={ref}>
      <span className="open-start" id={id} />
      <div className="open-pin">
        <div className="open-photo"><div>{photo}</div></div>
        <div className="open-text">{children}</div>
      </div>
    </div>
  );
}

// from the top edge at 70% of the screen to the bottom edge at 60%
const reading = (box: DOMRect, screen: number) => (0.7 * screen - box.top) / (box.height + 0.1 * screen);
const fill = (el: HTMLElement, v: number) => el.style.setProperty("--grown", `${v}`);

/** Stem that grows down the timeline as it is read. */
export function Stem() {
  const ref = useTravel(reading, fill);
  const line = "M20 0C13 60 27 120 20 180S14 300 20 360 26 480 20 540 13 660 20 720 26 860 20 1000";
  return (
    <div className="stem-line" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 40 1000" preserveAspectRatio="none"><path d={line} /></svg>
      <svg className="grown" viewBox="0 0 40 1000" preserveAspectRatio="none"><path d={line} /></svg>
    </div>
  );
}
