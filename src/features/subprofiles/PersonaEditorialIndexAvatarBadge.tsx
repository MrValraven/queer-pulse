import { Avatar } from "../../shared/components/ui";
import { safeHref } from "../../shared/lib/safeHref";
import type { PublicSubprofileView } from "./api/subprofiles.adapters";
import styles from "./PersonaEditorialIndex.module.css";

/** Badge diameters in px. Keep in step with `--avatar-badge-size` in the CSS
 *  module, which sizes the room left for the half that hangs below. */
const BADGE_SIZE_BY_VARIANT = {
  panel: 80,
  feature: 96,
} as const;

/**
 * The persona's avatar as a round badge hanging off the lower-left edge of its
 * cover or colour plate, half over it and half below, like a profile header.
 * The caller positions it inside a `position: relative` box that has the
 * cover's height. It renders only for a persona with an avatar photo, and it
 * is decorative: the name sits right below, so the image is `alt=""` and the
 * wrapper is hidden from assistive tech. Initials are left empty, so a photo
 * that fails to load leaves a plain tinted disc.
 */
export function PersonaEditorialIndexAvatarBadge({
  persona,
  variant,
}: {
  persona: PublicSubprofileView;
  variant: "panel" | "feature";
}) {
  const avatarHref = safeHref(persona.avatarUrl);
  if (!avatarHref) return null;
  return (
    <div className={styles.avatarBadge} aria-hidden>
      <Avatar
        initials=""
        src={avatarHref}
        tint="plum"
        size={BADGE_SIZE_BY_VARIANT[variant]}
      />
    </div>
  );
}
