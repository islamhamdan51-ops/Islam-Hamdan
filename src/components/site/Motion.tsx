"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/** Marks [data-r] elements with data-in the first time they enter the screen. */
export function Reveals() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-r]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return null;
}

const part = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));
const ease = (v: number) => 1 - (1 - v) ** 2;

/** Photo that opens from a framed window to the full screen as the page scrolls. */
export function Open({ photo, children }: { photo: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  // plain functions on purpose: range-based transforms are handed to the browser's own scroll
  // timeline, which measured this pinned section wrongly and snapped back to the first frame
  const clipPath = useTransform(p, (v) => {
    const left = 1 - ease(part(v, 0.22, 0.66));
    return `inset(${16 * left}% ${24 * left}%)`;
  });
  const scale = useTransform(p, (v) => 1.18 - 0.18 * part(v, 0.2, 1));
  const opacity = useTransform(p, (v) => part(v, 0.62, 0.76));
  const y = useTransform(p, (v) => 40 * (1 - ease(part(v, 0.62, 0.82))));
  return (
    <div className="open" ref={ref}>
      <div className="open-pin">
        <motion.div className="open-photo" style={still ? undefined : { clipPath }}>
          <motion.div style={still ? undefined : { scale }}>{photo}</motion.div>
        </motion.div>
        <motion.div className="open-text" style={still ? undefined : { opacity, y }}>{children}</motion.div>
      </div>
    </div>
  );
}

/** Irrigation line that fills with water as the timeline is read. */
export function Hose() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);
  const line = "M20 0C13 60 27 120 20 180S14 300 20 360 26 480 20 540 13 660 20 720 26 860 20 1000";
  return (
    <div className="hose" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 40 1000" preserveAspectRatio="xMidYMin slice"><path d={line} /></svg>
      <motion.svg className="water" viewBox="0 0 40 1000" preserveAspectRatio="xMidYMin slice" style={still ? undefined : { clipPath }}><path d={line} /></motion.svg>
    </div>
  );
}
