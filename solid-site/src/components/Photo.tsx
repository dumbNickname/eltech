import { photoBySlug, photoSize, photoSrc, photoSrcset } from "~/utils/images";

interface PhotoProps {
  slug: string;
  /** `sizes` attribute: how wide the photo is shown at each breakpoint. */
  sizes: string;
  class?: string;
  alt?: string;
  eager?: boolean;
}

export default function Photo(props: PhotoProps) {
  const photo = () => photoBySlug(props.slug);
  const size = () => photoSize(props.slug);
  return (
    <picture class={props.class}>
      <source type="image/avif" srcset={photoSrcset(props.slug, "avif")} sizes={props.sizes} />
      <img
        src={photoSrc(props.slug, 960)}
        srcset={photoSrcset(props.slug, "jpg")}
        sizes={props.sizes}
        width={size().width}
        height={size().height}
        alt={props.alt ?? photo().alt}
        loading={props.eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
