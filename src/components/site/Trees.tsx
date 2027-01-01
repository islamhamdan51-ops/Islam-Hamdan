"use client";

import { useEffect, useRef } from "react";
import { num, type Lang } from "@/data/site";

/** Counts up to `n` once, when first seen. The final number is in the HTML from the start. */
export function Count({ n, lang, plus = false }: { n: number; lang: Lang; plus?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = (v: number) => num(v, lang) + (plus ? "+" : "");
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        el.textContent = text(Math.round(n * (1 - (1 - p) ** 4)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = text(n);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, plus, lang]);
  return <span ref={ref}>{text(n)}</span>;
}

/** Draws exactly `count` seedlings in planted rows, sweeping in like a planting line. */
export function Trees({ count, label }: { count: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;
    let finished = false;
    let width = 0;

    const layout = () => {
      cancelAnimationFrame(frame);
      width = box.clientWidth;
      const gap = width < 600 ? 5 : width < 1000 ? 6.5 : 8;
      const cols = Math.floor(width / gap);
      const rows = Math.ceil(count / cols);
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const height = rows * gap * 1.25 + 4;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineCap = "round";
      const order = Array.from({ length: count }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const jitter = Math.sin(i * 12.9898) * 43758.5453;
        const r = jitter - Math.floor(jitter);
        return { col, row, r, at: col / cols + r * 0.25 + (row / rows) * 0.2 };
      }).sort((a, b) => a.at - b.at);

      const draw = ({ col, row, r }: (typeof order)[number]) => {
        const x = col * gap + gap / 2;
        const y = (row + 1) * gap * 1.25;
        const h = gap * (0.62 + r * 0.38);
        const lean = (r - 0.5) * gap * 0.25;
        ctx.strokeStyle = r > 0.66 ? "#0f5a34" : r > 0.33 ? "#17703f" : "#2a7d2e";
        ctx.lineWidth = gap * 0.13;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + lean, y - h);
        ctx.moveTo(x + lean * 0.4, y - h * 0.42);
        ctx.lineTo(x - gap * 0.3, y - h * 0.75);
        ctx.moveTo(x + lean * 0.6, y - h * 0.55);
        ctx.lineTo(x + gap * 0.32, y - h * 0.9);
        ctx.stroke();
      };

      if (still || finished) return order.forEach(draw);
      if (!visible) return;
      let i = 0;
      const t0 = performance.now();
      const step = (t: number) => {
        const upto = Math.min(count, Math.ceil(count * ((t - t0) / 2600)));
        for (; i < upto; i++) draw(order[i]);
        if (i < count) frame = requestAnimationFrame(step);
        else finished = true;
      };
      frame = requestAnimationFrame(step);
    };

    layout();
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || visible) return;
      visible = true;
      seen.disconnect();
      if (!still) layout();
    }, { rootMargin: "0px 0px -15% 0px" });
    seen.observe(canvas);
    const size = new ResizeObserver(() => {
      if (box.clientWidth !== width) layout();
    });
    size.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      size.disconnect();
    };
  }, [count]);
  return <div className="trees"><canvas ref={ref} role="img" aria-label={label} /></div>;
}
