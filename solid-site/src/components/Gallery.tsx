import { createSignal, For, Show } from "solid-js";
import type { Photo as PhotoData } from "~/utils/images";
import { photoSize, photoSrc, photoSrcset } from "~/utils/images";
import Photo from "./Photo";
import styles from "./Gallery.module.css";

interface GalleryProps {
  photos: PhotoData[];
  /** Grid sizes attribute for the thumbnails. */
  sizes?: string;
}

// Each tile is a real link to the full-size photo, so without JavaScript it
// still opens the picture. With JavaScript it opens a modal <dialog> instead,
// with arrows (and arrow keys) to move between photos.
export default function Gallery(props: GalleryProps) {
  const [index, setIndex] = createSignal(0);
  let dialog!: HTMLDialogElement;

  const isTall = (slug: string) => photoSize(slug).height > photoSize(slug).width;
  // Tall photos take two cells. With an odd cell count, the last wide photo
  // spans both columns of the two-column layout so the grid ends flat.
  const fillIndex = () => {
    const cells = props.photos.reduce((n, p) => n + (isTall(p.slug) ? 2 : 1), 0);
    if (cells % 2 === 0) return -1;
    return props.photos.findLastIndex((p) => !isTall(p.slug));
  };

  const current = () => props.photos[index()];
  const open = (i: number, e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setIndex(i);
    dialog.showModal();
  };
  const step = (by: number) => setIndex((i) => (i + by + props.photos.length) % props.photos.length);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  };

  const onDialogClick = (e: MouseEvent) => {
    if (e.target === dialog) dialog.close();
  };

  return (
    <>
      <ul class={styles.grid}>
        <For each={props.photos}>
          {(photo, i) => (
            <li class={styles.tile} data-shape={isTall(photo.slug) ? "tall" : "wide"} data-fill={i() === fillIndex() ? "" : undefined} data-reveal>
              <a class={styles.link} href={photoSrc(photo.slug, 1600)} onClick={(e) => open(i(), e)}>
                <Photo slug={photo.slug} sizes={props.sizes ?? "(max-width: 1100px) 50vw, 400px"} />
                <span class={styles.caption}>
                  <strong>{photo.title}</strong>
                  <span>{photo.caption}</span>
                </span>
              </a>
            </li>
          )}
        </For>
      </ul>

      <dialog ref={dialog} class={styles.lightbox} aria-label="Zdjęcie z realizacji" onKeyDown={onKey} onClick={onDialogClick}>
        <Show when={current()}>
          {(photo) => (
            <figure class={styles.figure}>
              <picture>
                <source type="image/avif" srcset={photoSrcset(photo().slug, "avif")} sizes="100vw" />
                <img src={photoSrc(photo().slug, 1600)} srcset={photoSrcset(photo().slug, "jpg")} sizes="100vw" alt={photo().alt} />
              </picture>
              <figcaption>
                <strong>{photo().title}.</strong> {photo().caption}
                <span class={styles.count}>
                  {index() + 1} z {props.photos.length}
                </span>
              </figcaption>
            </figure>
          )}
        </Show>
        <button type="button" class={`${styles.nav} ${styles.prev}`} onClick={() => step(-1)} aria-label="Poprzednie zdjęcie">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5 8 12l7 7" />
          </svg>
        </button>
        <button type="button" class={`${styles.nav} ${styles.next}`} onClick={() => step(1)} aria-label="Następne zdjęcie">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
        <button type="button" class={styles.close} onClick={() => dialog.close()} aria-label="Zamknij">
          <span aria-hidden="true">×</span>
        </button>
      </dialog>
    </>
  );
}
