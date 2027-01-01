"use client";

import { useEffect, useRef } from "react";

/** Draws exactly `count` seedlings in planted rows, sweeping in once like a planting line. The figure itself never moves. */
export function Trees({ count, label }: { count: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mirrored = document.documentElement.dir === "rtl";
    let frame = 0;
    let visible = false;
    let finished = still;
    let width = 0;

    const layout = () => {
      cancelAnimationFrame(frame);
      width = box.clientWidth;
      // every screen gets about the same height, half a phone screen, so the marks shrink with the width
      const gap = Math.sqrt((width * 390) / (count * 1.25));
      const cols = Math.floor(width / gap);
      const rows = Math.ceil(count / cols);
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      const height = rows * gap * 1.25 + 4;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineCap = "round";
      if (!visible && !finished) return;
      const order = Array.from({ length: count }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const jitter = Math.sin(i * 12.9898) * 43758.5453;
        const r = jitter - Math.floor(jitter);
        return { col, row, r, at: col / cols + r * 0.25 + (row / rows) * 0.2 };
      }).sort((a, b) => a.at - b.at);

      const draw = ({ col, row, r }: (typeof order)[number]) => {
        const along = col * gap + gap / 2;
        const x = mirrored ? width - along : along;
        const y = (row + 1) * gap * 1.25;
        const h = gap * (0.62 + r * 0.38);
        const lean = (r - 0.5) * gap * 0.25;
        ctx.strokeStyle = r > 0.66 ? "#0f5a34" : r > 0.33 ? "#17703f" : "#2a7d2e";
        ctx.lineWidth = Math.max(0.5, gap * 0.13);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + lean, y - h);
        ctx.moveTo(x + lean * 0.4, y - h * 0.42);
        ctx.lineTo(x - gap * 0.3, y - h * 0.75);
        ctx.moveTo(x + lean * 0.6, y - h * 0.55);
        ctx.lineTo(x + gap * 0.32, y - h * 0.9);
        ctx.stroke();
      };

      if (finished) return order.forEach(draw);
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

    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || visible) return;
      visible = true;
      seen.disconnect();
      if (!finished && width) layout();
    }, { rootMargin: "0px 0px -15% 0px" });
    seen.observe(canvas);
    // the first report comes right after the page is laid out, so nothing is measured while it starts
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
