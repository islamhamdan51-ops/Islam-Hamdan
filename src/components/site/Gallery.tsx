"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { dir, ui, type Lang } from "@/data/site";
import { galleryPhotos as photos, Photo } from "./Photo";

export function Gallery({ lang }: { lang: Lang }) {
  const box = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const caption = (i: number) => photos[i][lang] ?? ui.photo[lang];
  const go = (by: number) => setAt((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  const onKey = (e: KeyboardEvent) => {
    const right = dir(lang) === "rtl" ? -1 : 1;
    if (e.key === "ArrowRight") go(right);
    if (e.key === "ArrowLeft") go(-right);
  };
  return (
    <>
      <ul className="wall">
        {photos.map((p, i) => (
          <li key={p.file} data-r="">
            <button type="button" data-track="Photo opened" onClick={() => { setAt(i); box.current?.showModal(); }}>
              <Photo photo={p} alt={caption(i)} sizes="(min-width: 960px) 30vw, 44vw" />
              {p[lang] && <span aria-hidden="true">{p[lang]}</span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog className="viewer" ref={box} aria-label={ui.photo[lang]} onClose={() => setAt(null)} onKeyDown={onKey} onClick={(e) => e.target === box.current && box.current?.close()}>
        {at !== null && (
          <figure>
            <Photo key={photos[at].file} photo={photos[at]} alt={caption(at)} sizes="94vw" eager />
            <figcaption aria-live="polite">{caption(at)}</figcaption>
            <div>
              <button type="button" onClick={() => go(-1)}>{ui.prev[lang]}</button>
              <button type="button" onClick={() => go(1)}>{ui.next[lang]}</button>
              <button type="button" onClick={() => box.current?.close()}>{ui.close[lang]}</button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
