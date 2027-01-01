import type { CSSProperties } from "react";
import manifest from "@/data/photos.json";

export type SitePhoto = keyof typeof manifest.site;
export type PhotoData = {
  id: string;
  file: string;
  w: number;
  h: number;
  widths: number[];
  tone: string;
  focus?: string;
  es?: string;
  en?: string;
  fr?: string;
  ar?: string;
};

export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const gallery = manifest.gallery as PhotoData[];
const pick = (id: string) => gallery.find((p) => p.id === id) ?? gallery[0];
/** Two gallery photos have a place of their own, so the field gallery leaves them out. */
export const missionTeam = pick("g-akakus-team");
export const youthDay = pick("g-youth-day");
export const sitePhoto = (name: SitePhoto): PhotoData => manifest.site[name];
export const galleryPhotos = [...gallery.filter((p) => p !== missionTeam && p !== youthDay), sitePhoto("circle"), sitePhoto("wall")];

const url = (p: PhotoData, w: number) => `${base}/photos/${p.file}-${w}.webp`;

type Props = { photo: PhotoData; alt: string; sizes: string; eager?: boolean; className?: string; style?: CSSProperties };

export function Photo({ photo, alt, sizes, eager, className, style }: Props) {
  const middle = photo.widths.find((w) => w >= 960) ?? photo.widths[photo.widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(photo, middle)}
      srcSet={photo.widths.map((w) => `${url(photo, w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
      style={{ backgroundColor: photo.tone, objectPosition: photo.focus, ...style }}
    />
  );
}
