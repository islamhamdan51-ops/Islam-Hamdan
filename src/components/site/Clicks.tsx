"use client";

import { useEffect } from "react";
import type { Lang } from "@/data/site";

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string>) => void };
  }
}

/** Sends one named event for every click on an element that carries data-track. */
export function Clicks({ lang }: { lang: Lang }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // auxclick also covers the right button, which opens nothing
      if (e.button > 1) return;
      const name = (e.target as Element).closest?.("[data-track]")?.getAttribute("data-track");
      if (name) window.umami?.track(name, { language: lang });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, [lang]);
  return null;
}
