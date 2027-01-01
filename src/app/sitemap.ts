import type { MetadataRoute } from "next";
import { site } from "@/data/address";
import { langs, route, slugs } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return slugs.flatMap((page) =>
    langs.map((lang) => ({
      url: site + route(lang, page),
      alternates: { languages: { ...Object.fromEntries(langs.map((l) => [l, site + route(l, page)])), "x-default": site + route("en", page) } },
    })),
  );
}
