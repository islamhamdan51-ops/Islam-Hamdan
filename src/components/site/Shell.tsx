import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/data/address";
import { analytics, dir, home, langs, links, pages, person, route, ui, type Lang, type PageId } from "@/data/site";
import { Clicks } from "./Clicks";
import { base } from "./Photo";
import "@/app/globals.css";

const display = Alexandria({ subsets: ["latin", "latin-ext"], variable: "--display", display: "swap", adjustFontFallback: false });
const text = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--text", display: "swap" });
// only Arabic pages use it, so the others do not preload it
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--text-ar", display: "swap", preload: false, adjustFontFallback: false });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1d1524" };

const cover = (lang: Lang) => (lang === "ar" ? "/og-ar.jpg" : "/og.jpg");

export function metadataFor(lang: Lang, page: PageId): Metadata {
  const url = site + route(lang, page);
  const title = page === "home" ? pages.home.title[lang] : `${pages[page].title[lang]} | ${person.full[lang]}`;
  const description = pages[page].intro[lang];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...Object.fromEntries(langs.map((l) => [l, site + route(l, page)])), "x-default": site + route("en", page) } },
    icons: { icon: `${base}/icon.svg`, apple: `${base}/apple-icon.png` },
    openGraph: { title, description, url, siteName: person.full[lang], type: page === "home" ? "profile" : "website", locale: { en: "en_US", es: "es_ES", fr: "fr_FR", ar: "ar_LY" }[lang], images: [{ url: `${site}${cover(lang)}`, width: 1200, height: 630, alt: `${person.full[lang]}. ${home.role[lang]}` }] },
    twitter: { card: "summary_large_image", title, description, images: [`${site}${cover(lang)}`] },
  };
}

/** schema.org description of Islam, from facts the pages already show. */
export const schema = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.full[lang],
  alternateName: person.full[lang === "ar" ? "en" : "ar"],
  url: site + route(lang, "home"),
  image: `${site}${cover(lang)}`,
  jobTitle: home.role[lang],
  description: pages.home.intro[lang],
  worksFor: { "@type": "Organization", name: { en: "Rehla for Sustainable Development", es: "Rehla for Sustainable Development", fr: "Rehla for Sustainable Development", ar: "مؤسسة رحلة للتنمية المستدامة" }[lang] },
  alumniOf: { "@type": "CollegeOrUniversity", name: { en: "University of Tripoli", es: "Universidad de Trípoli", fr: "Université de Tripoli", ar: "جامعة طرابلس" }[lang] },
  address: { "@type": "PostalAddress", addressLocality: { en: "Tripoli", es: "Trípoli", fr: "Tripoli", ar: "طرابلس" }[lang], addressCountry: "LY" },
  knowsLanguage: ["ar", "en", "fr"],
  email: `mailto:${links.email}`,
  sameAs: [links.linkedin],
});

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} dir={dir(lang)} className={`${display.variable} ${text.variable} ${arabic.variable}`}>
      <body>
        <a className="skip" href="#main">{ui.skip[lang]}</a>
        {children}
        {analytics.websiteId && (
          <>
            <script defer src="https://cloud.umami.is/script.js" data-website-id={analytics.websiteId} data-domains={analytics.domains} data-do-not-track="true" />
            <Clicks lang={lang} />
          </>
        )}
      </body>
    </html>
  );
}
