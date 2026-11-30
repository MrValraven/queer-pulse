import type { ReactNode } from "react";
import { FiFilm } from "react-icons/fi";
import { ImageSlot, type ImageSlotTint } from "../../shared/components/ui";
import styles from "./CinemaAtoms.module.css";

const EMPTY_TINT_CLASS: Record<ImageSlotTint, string | undefined> = {
  default: undefined,
  coral: styles.tintCoral,
  jade: styles.tintJade,
  plum: styles.tintPlum,
};

/**
 * A display title joined from the `titlePre/titleEm/titlePost` data shape as
 * plain text. Card, poster, collection and watch titles render without the
 * coral-italic emphasis, which Cinema keeps for page hero and section-head
 * titles only. (Promoted from the shorts-only `ShortTitle`.)
 */
export function SplitTitle({
  pre,
  em,
  post,
}: {
  pre?: ReactNode;
  em?: ReactNode;
  post?: ReactNode;
}) {
  return (
    <>
      {pre}
      {em}
      {post}
    </>
  );
}

/**
 * The absolute-inset poster image shared by every cinema poster card. The
 * parent element owns the aspect-ratio frame and any sibling badges; this fills
 * it. Style-agnostic - pass `radius` to match each card's corner. With no image
 * it shows a tinted frame with a film glyph and no text; a surface that wants a
 * caption passes `placeholder`. A card that draws its own centre mark over the
 * slot (a play disc) passes `isGlyphHidden`, which drops the film glyph and the
 * inner mat so only the tinted frame stays under that mark.
 */
export function PosterSlot({
  src,
  tint,
  alt,
  radius = 12,
  placeholder,
  srcSize,
  isGlyphHidden = false,
}: {
  src?: string;
  tint?: ImageSlotTint;
  alt?: string;
  radius?: number;
  placeholder?: string;
  srcSize?: number;
  isGlyphHidden?: boolean;
}) {
  if (!src && placeholder === undefined) {
    const emptyClassName = [
      styles.posterEmpty,
      EMPTY_TINT_CLASS[tint ?? "default"],
      isGlyphHidden && styles.posterEmptyBare,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div
        className={emptyClassName}
        style={{ borderRadius: radius }}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        {!isGlyphHidden && <FiFilm aria-hidden />}
      </div>
    );
  }
  return (
    <ImageSlot
      src={src}
      alt={alt}
      tint={tint}
      width="100%"
      height="100%"
      radius={radius}
      srcSize={srcSize}
      placeholder={placeholder ?? ""}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}
