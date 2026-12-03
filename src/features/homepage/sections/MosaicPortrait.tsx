import type { Ref } from "react";
import type { AvatarTint } from "../../../shared/components/ui";
import { cx } from "../../../shared/lib/cx";
import { useFallbackImage } from "../../../shared/lib/publicFileUrl";
import { portraitFramingStyle } from "../../members/memberPhotoFraming";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaic.module.css";

const tintClass: Record<AvatarTint, string | undefined> = {
  coral: styles.tintCoral,
  jade: styles.tintJade,
  plum: styles.tintPlum,
  default: styles.tintPlum,
  auth: styles.tintPlum,
};

interface MosaicPortraitProps {
  view: SpotlightView;
  className?: string;
  /** The hero follows the saved framing; tiles keep their fixed crop. */
  shouldApplyFraming?: boolean;
  /** Handed down by `EditablePortrait` so the editor can reach the <img>. */
  imageRef?: Ref<HTMLImageElement>;
}

/**
 * A portrait or, when there is none, the member's initials on their tint. A
 * framed hero portrait carries the framing custom properties and
 * `data-framed`; an unframed one keeps no style and no extra attribute. A
 * photo the viewer may not load, or one that fails, shows the initials too.
 */
export function MosaicPortrait({
  view,
  className,
  shouldApplyFraming = false,
  imageRef,
}: MosaicPortraitProps) {
  const { imageSrc, handleImageError } = useFallbackImage(view.photoUrl);
  if (!imageSrc) {
    return (
      <span
        className={cx(className, styles.initials, tintClass[view.tint])}
        aria-hidden
      >
        {view.initials}
      </span>
    );
  }
  const framing = shouldApplyFraming ? view.photoFraming : null;
  return (
    <img
      ref={imageRef}
      className={className}
      src={imageSrc}
      alt=""
      width={640}
      height={800}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      style={framing ? portraitFramingStyle(framing) : undefined}
      data-framed={framing ? "" : undefined}
      onError={handleImageError}
    />
  );
}
