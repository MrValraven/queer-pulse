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
 * A split display title with the coral-italic emphasis word:
 * `pre` + `<em>em</em>` + `post`. Style-agnostic - the emphasis colour comes
 * from each consumer's own `h2/h3 em` rule, so the one atom serves every cinema
 * poster/collection/watch title that follows the `titlePre/titleEm/titlePost`
 * data shape. (Promoted from the shorts-only `ShortTitle`.)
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
      {em && <em>{em}</em>}
      {post}
    </>
  );
}

/**
 * The absolute-inset poster image shared by every cinema poster card. The
 * parent element owns the aspect-ratio frame and any sibling badges; this fills
 * it. Style-agnostic - pass `radius` to match each card's corner. With no image
 * it shows a tinted frame with a film glyph and no text; a surface that wants a
 * caption passes `placeholder`.
 */
export function PosterSlot({
  src,
  tint,
  alt,
  radius = 12,
  placeholder,
  srcSize,
}: {
  src?: string;
  tint?: ImageSlotTint;
  alt?: string;
  radius?: number;
  placeholder?: string;
  srcSize?: number;
}) {
  if (!src && placeholder === undefined) {
    const emptyClassName = [
      styles.posterEmpty,
      EMPTY_TINT_CLASS[tint ?? "default"],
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
        <FiFilm aria-hidden />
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
