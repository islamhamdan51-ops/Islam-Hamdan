"use client";

import { useEffect, useRef } from "react";

/** Draws exactly `count` seedlings in planted rows, all at once: a half-drawn field would show a wrong number. */
export function Trees({ count, label }: { count: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    let width = 0;

    const layout = () => {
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
      for (let i = 0; i < count; i++) {
        const jitter = Math.sin(i * 12.9898) * 43758.5453;
        const r = jitter - Math.floor(jitter);
        const x = (i % cols) * gap + gap / 2;
        const y = (Math.floor(i / cols) + 1) * gap * 1.25;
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
      }
    };

    layout();
    const size = new ResizeObserver(() => {
      if (box.clientWidth !== width) layout();
    });
    size.observe(box);
    return () => size.disconnect();
  }, [count]);
  return <div className="trees"><canvas ref={ref} role="img" aria-label={label} /></div>;
}
