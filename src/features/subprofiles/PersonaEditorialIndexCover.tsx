import { createElement } from "react";
import { ImageSlot } from "../../shared/components/ui";
import { safeHref } from "../../shared/lib/safeHref";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { PublicSubprofileView } from "./api/subprofiles.adapters";
import { KIND_LABEL_KEYS, kindIcon } from "./subprofile-kinds";
import { DEFAULT_ACCENT } from "./subprofilePresence.data";
import { editorialPlateInkStyle } from "./PersonaEditorialIndex.data";
import styles from "./PersonaEditorialIndex.module.css";

const FRAME_CLASS_BY_VARIANT = {
  panel: styles.coverFrame,
  feature: `${styles.coverFrame} ${styles.coverFrameFeature}`,
  thumb: styles.thumbFrame,
} as const;

/**
 * The persona's visual for the editorial index: its cover photo when it has
 * one (framed on the saved focal point), else a colour plate in the persona's
 * accent with the craft set in Fraunces. The `thumb` variant is the small
 * square on the stacked layout, where the avatar stands in for a missing cover
 * before the plate does. `number` prints in the plate's corner when given; the
 * single-persona feature leaves it out.
 *
 * Reads `--accent-tint` from the caller's `accentStyle`. Plate text takes its
 * ink from `editorialPlateInkStyle`, plum on light accents and cream on dark.
 */
export function PersonaEditorialIndexCover({
  persona,
  number,
  variant,
}: {
  persona: PublicSubprofileView;
  number?: string;
  variant: "panel" | "feature" | "thumb";
}) {
  const { t } = useTranslation();
  const isThumb = variant === "thumb";
  const coverHref = safeHref(persona.coverUrl);
  const avatarHref = safeHref(persona.avatarUrl);
  const imageHref = coverHref ?? (isThumb ? avatarHref : null);
  const frameClass = FRAME_CLASS_BY_VARIANT[variant];

  if (imageHref) {
    return (
      <div className={frameClass}>
        <ImageSlot
          src={imageHref}
          alt=""
          tint="plum"
          // A saved crop only describes the cover; an avatar fills as-is.
          focus={coverHref ? persona.coverCrop : undefined}
          radius={0}
          width="100%"
          height="100%"
          srcSize={isThumb ? 160 : 900}
        />
      </div>
    );
  }

  return (
    <div
      className={`${frameClass} ${styles.plate}`}
      style={editorialPlateInkStyle(persona.accent ?? DEFAULT_ACCENT)}
      aria-hidden
    >
      {createElement(kindIcon(persona.kind), {
        className: isThumb ? styles.plateIconThumb : styles.plateIcon,
      })}
      {!isThumb && (
        <>
          {number && <span className={styles.plateNumber}>{number}</span>}
          <span className={styles.plateCraft}>
            {t(KIND_LABEL_KEYS[persona.kind])}
          </span>
        </>
      )}
    </div>
  );
}
