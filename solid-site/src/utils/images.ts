import sizes from "~/data/photo-sizes.json";
import photos from "~/data/photos.json";

export type Photo = (typeof photos)[number];

const manifest = sizes as Record<string, { width: number; height: number; widths: number[] }>;

/** Path (relative to <base href>) of one size of a job photo. */
export function photoSrc(slug: string, width: number, ext: "jpg" | "avif" = "jpg"): string {
  return `images/realizacje/${slug}-${width}.${ext}`;
}

export function photoSrcset(slug: string, ext: "jpg" | "avif"): string {
  return manifest[slug].widths.map((w) => `${photoSrc(slug, w, ext)} ${w}w`).join(", ");
}

/** Intrinsic aspect of a photo, for width/height attributes (no layout shift). */
export function photoSize(slug: string, width = 960): { width: number; height: number } {
  const m = manifest[slug];
  return { width, height: Math.round((m.height * width) / m.width) };
}

export function photoBySlug(slug: string): Photo {
  const photo = photos.find((p) => p.slug === slug);
  if (!photo) throw new Error(`Unknown photo: ${slug}`);
  return photo;
}
