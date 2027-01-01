"use client";

import { useEffect, useRef } from "react";
import { href, langNames, langs, pages, person, slugs, ui, type Lang, type PageId } from "@/data/site";

/** One button with the current language; the list opens under it, and works without scripts. */
function Languages({ lang, page }: { lang: Lang; page: PageId }) {
  const box = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const outside = (e: Event) => {
      if (!el.contains(e.target as Node)) el.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <details className="langs" ref={box}>
      <summary aria-label={`${ui.language[lang]}: ${langNames[lang]}`}>
        {langNames[lang]}
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5l5-5" /></svg>
      </summary>
      <ul>
        {langs.map((l) => (
          <li key={l}><a href={href(l, page)} lang={l} hrefLang={l} data-track={`Language: ${langNames[l]}`} aria-current={l === lang ? "true" : undefined}>{langNames[l]}</a></li>
        ))}
      </ul>
    </details>
  );
}

export function Nav({ lang, page }: { lang: Lang; page: PageId }) {
  const menu = useRef<HTMLDialogElement>(null);
  const items = slugs.map((s) => (
    <a key={s} href={href(lang, s)} aria-current={s === page ? "page" : undefined}>{pages[s].nav[lang]}</a>
  ));
  return (
    <header className="top">
      <a className="brand" href={href(lang, "home")}>{person.full[lang]}</a>
      <nav className="tabs" aria-label={ui.menu[lang]}>{items}</nav>
      <Languages lang={lang} page={page} />
      <button type="button" className="burger" onClick={() => menu.current?.showModal()}>{ui.menu[lang]}</button>
      <dialog className="menu" ref={menu} aria-label={ui.menu[lang]}>
        <button type="button" onClick={() => menu.current?.close()}>{ui.close[lang]}</button>
        <nav>{items}</nav>
      </dialog>
    </header>
  );
}
