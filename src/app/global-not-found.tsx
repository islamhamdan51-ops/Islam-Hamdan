import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { dir, href, langs, pages, slugs, type T } from "@/data/site";

export const metadata: Metadata = { title: "Page not found | Islam Hamdan", robots: { index: false } };

const message: T = {
  en: "This page does not exist, or it has moved.",
  es: "Esta página no existe o ha cambiado de dirección.",
  fr: "Cette page n'existe pas ou a changé d'adresse.",
  ar: "هذه الصفحة غير موجودة، أو تغيّر عنوانها.",
};

/** One file answers every unknown address, so it speaks every language. */
export default function NotFound() {
  return (
    <Shell lang="en">
      <main id="main" className="lost">
        <h1>Page not found</h1>
        <ul>
          {langs.map((l) => (
            <li key={l} lang={l} dir={dir(l)}>
              <p>{message[l]}</p>
              <nav aria-label={pages.home.nav[l]}>{slugs.map((s) => <a key={s} href={href(l, s)}>{pages[s].nav[l]}</a>)}</nav>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}
