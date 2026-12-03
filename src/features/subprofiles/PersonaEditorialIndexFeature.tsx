import { safeHref } from "../../shared/lib/safeHref";
import { accentStyle, DEFAULT_ACCENT } from "./subprofilePresence.data";
import { PersonaEditorialIndexCover } from "./PersonaEditorialIndexCover";
import { PersonaEditorialIndexAvatarBadge } from "./PersonaEditorialIndexAvatarBadge";
import { PersonaEditorialIndexDetails } from "./PersonaEditorialIndexDetails";
import type { EditorialIndexEntry } from "./PersonaEditorialIndexEntries";
import styles from "./PersonaEditorialIndex.module.css";

/**
 * The editorial index with exactly one persona. A contents list of one entry
 * beside a preview of that same entry would say everything twice, so a lone
 * persona gets a single wide feature: the cover or colour plate on
 * one side, the name at display size with tagline, facts and Visit on the
 * other. The persona's avatar badge hangs off the cover's lower-left edge. It
 * stacks on its own below a container query breakpoint.
 */
export function PersonaEditorialIndexFeature({
  entry,
}: {
  entry: EditorialIndexEntry;
}) {
  const { persona } = entry;
  return (
    <article
      className={styles.feature}
      style={accentStyle(persona.accent ?? DEFAULT_ACCENT)}
    >
      <div
        className={styles.featureCover}
        data-has-avatar-badge={safeHref(persona.avatarUrl) !== null}
      >
        <PersonaEditorialIndexCover persona={persona} variant="feature" />
        <PersonaEditorialIndexAvatarBadge persona={persona} variant="feature" />
      </div>
      <div className={`${styles.details} ${styles.featureBody}`}>
        <PersonaEditorialIndexDetails
          entry={entry}
          variant="feature"
          hasCoverCraft={!safeHref(persona.coverUrl)}
        />
      </div>
    </article>
  );
}
