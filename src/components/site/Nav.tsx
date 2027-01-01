"use client";

import { useRef } from "react";
import { href, langNames, langs, langTabs, pages, person, slugs, ui, type Lang, type PageId } from "@/data/site";

export function Nav({ lang, page }: { lang: Lang; page: PageId }) {
  const menu = useRef<HTMLDialogElement>(null);
  const items = slugs.map((s) => (
    <a key={s} href={href(lang, s)} aria-current={s === page ? "page" : undefined}>{pages[s].nav[lang]}</a>
  ));
  return (
    <header className="top">
      <a className="brand" href={href(lang, "home")}>{person.full[lang]}</a>
      <nav className="tabs" aria-label={ui.menu[lang]}>{items}</nav>
      <nav className="langs" aria-label={ui.language[lang]}>
        {langs.map((l) => (
          <a key={l} href={href(l, page)} lang={l} hrefLang={l} data-track={`Language: ${langNames[l]}`} aria-label={langNames[l]} aria-current={l === lang ? "true" : undefined}>{langTabs[l]}</a>
        ))}
      </nav>
      <button type="button" className="burger" onClick={() => menu.current?.showModal()}>{ui.menu[lang]}</button>
      <dialog className="menu" ref={menu} aria-label={ui.menu[lang]}>
        <button type="button" onClick={() => menu.current?.close()}>{ui.close[lang]}</button>
        <nav>{items}</nav>
      </dialog>
    </header>
  );
}
