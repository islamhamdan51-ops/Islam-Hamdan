import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { langs, pages, route, ui, type Lang, type PageId } from "@/data/site";
import { base } from "./Photo";
import "@/app/globals.css";

const display = Alexandria({ subsets: ["latin", "latin-ext"], variable: "--display", display: "swap" });
const text = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--text", display: "swap" });

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (vercel && `https://${vercel}`) || "https://islam-hamdan.vercel.app").replace(/\/$/, "");

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export function metadataFor(lang: Lang, page: PageId): Metadata {
  const url = site + route(lang, page);
  const title = page === "home" ? pages.home.title[lang] : `${pages[page].title[lang]} | Islam Hamdan`;
  const description = pages[page].intro[lang];
  return {
    title,
    description,
    alternates: { canonical: url, languages: Object.fromEntries(langs.map((l) => [l, site + route(l, page)])) },
    icons: { icon: `${base}/icon.svg` },
    openGraph: { title, description, url, type: "profile", locale: { en: "en_US", es: "es_ES", fr: "fr_FR" }[lang], images: [{ url: `${site}/og.jpg`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [`${site}/og.jpg`] },
  };
}

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        {/* content is only hidden for entrance motion once scripts are known to run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">{ui.skip[lang]}</a>
        {children}
      </body>
    </html>
  );
}
