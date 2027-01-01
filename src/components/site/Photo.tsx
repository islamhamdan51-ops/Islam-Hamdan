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
};

export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const gallery = manifest.gallery as PhotoData[];
/** The team photo opens the southern mission, so the gallery below it leaves it out. */
export const missionTeam = gallery.find((p) => p.id === "g-akakus-team") ?? gallery[0];
export const galleryPhotos = gallery.filter((p) => p !== missionTeam);
export const sitePhoto = (name: SitePhoto): PhotoData => manifest.site[name];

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
