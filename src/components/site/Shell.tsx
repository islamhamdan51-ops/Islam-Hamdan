import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/data/address";
import { home, langs, links, pages, route, ui, type Lang, type PageId } from "@/data/site";
import { base } from "./Photo";
import "@/app/globals.css";

const display = Alexandria({ subsets: ["latin", "latin-ext"], variable: "--display", display: "swap", adjustFontFallback: false });
const text = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--text", display: "swap" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export function metadataFor(lang: Lang, page: PageId): Metadata {
  const url = site + route(lang, page);
  const title = page === "home" ? pages.home.title[lang] : `${pages[page].title[lang]} | Islam Hamdan`;
  const description = pages[page].intro[lang];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...Object.fromEntries(langs.map((l) => [l, site + route(l, page)])), "x-default": site + route("en", page) } },
    icons: { icon: `${base}/icon.svg`, apple: `${base}/apple-icon.png` },
    openGraph: { title, description, url, siteName: "Islam Hamdan", type: page === "home" ? "profile" : "website", locale: { en: "en_US", es: "es_ES", fr: "fr_FR" }[lang], images: [{ url: `${site}/og.jpg`, width: 1200, height: 630, alt: `Islam Hamdan. ${home.role[lang]}` }] },
    twitter: { card: "summary_large_image", title, description, images: [`${site}/og.jpg`] },
  };
}

/** schema.org description of Islam, from facts the pages already show. */
export const person = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Islam Hamdan",
  url: site + route(lang, "home"),
  image: `${site}/og.jpg`,
  jobTitle: home.role[lang],
  description: pages.home.intro[lang],
  worksFor: { "@type": "Organization", name: "Rehla for Sustainable Development" },
  alumniOf: { "@type": "CollegeOrUniversity", name: { en: "University of Tripoli", es: "Universidad de Trípoli", fr: "Université de Tripoli" }[lang] },
  address: { "@type": "PostalAddress", addressLocality: { en: "Tripoli", es: "Trípoli", fr: "Tripoli" }[lang], addressCountry: "LY" },
  knowsLanguage: ["ar", "en", "fr"],
  email: `mailto:${links.email}`,
  sameAs: [links.linkedin],
});

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">{ui.skip[lang]}</a>
        {children}
      </body>
    </html>
  );
}
