import { safeHref } from "../../shared/lib/safeHref";
import { accentStyle, DEFAULT_ACCENT } from "./subprofilePresence.data";
import { PersonaEditorialIndexCover } from "./PersonaEditorialIndexCover";
import { PersonaEditorialIndexAvatarBadge } from "./PersonaEditorialIndexAvatarBadge";
import { PersonaEditorialIndexDetails } from "./PersonaEditorialIndexDetails";
import type { EditorialIndexEntry } from "./PersonaEditorialIndexEntries";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./PersonaEditorialIndex.module.css";

/**
 * The split layout's sticky side panel. Every persona is rendered once, in
 * two stacks that share a cell each:
 *
 * - the covers lie on top of one another, so a swap is a true crossfade (the
 *   incoming cover also settles from a slight scale), with every image
 *   already loaded by the time it is shown. Each layer clips its cover inside
 *   a rounded box and carries the persona's avatar badge outside that box, so
 *   the badge hangs below the edge and fades in and out with its own cover;
 * - the text blocks share one grid cell, so the panel always has the tallest
 *   block's height and the list beside it never jumps on hover.
 *
 * Inactive layers are `inert` and hidden, so only the active persona's links
 * are in the accessibility tree and the Tab order. `onPointerEnter` freezes
 * the preview while the pointer is on the panel (see the hover intent hook).
 */
export function PersonaEditorialIndexPreview({
  entries,
  activeId,
  onPointerEnter,
}: {
  entries: EditorialIndexEntry[];
  activeId: string;
  onPointerEnter: () => void;
}) {
  const { t } = useTranslation();
  const hasAnyAvatarBadge = entries.some(
    (entry) => safeHref(entry.persona.avatarUrl) !== null,
  );
  return (
    <aside
      className={styles.preview}
      aria-label={t("subprofiles:alsoAs.previewLabel")}
      onPointerEnter={onPointerEnter}
    >
      <div
        className={styles.coverStack}
        data-has-avatar-badge={hasAnyAvatarBadge}
      >
        {entries.map((entry) => (
          <div
            key={entry.persona.id}
            className={styles.coverLayer}
            data-active={entry.persona.id === activeId}
            data-has-avatar-badge={safeHref(entry.persona.avatarUrl) !== null}
            style={accentStyle(entry.persona.accent ?? DEFAULT_ACCENT)}
          >
            <div className={styles.coverClip}>
              <PersonaEditorialIndexCover
                persona={entry.persona}
                number={entry.number}
                variant="panel"
              />
            </div>
            <PersonaEditorialIndexAvatarBadge
              persona={entry.persona}
              variant="panel"
            />
          </div>
        ))}
      </div>
      <div className={styles.detailsStack}>
        {entries.map((entry) => {
          const isActive = entry.persona.id === activeId;
          return (
            <div
              key={entry.persona.id}
              className={styles.details}
              data-active={isActive}
              inert={!isActive}
              style={accentStyle(entry.persona.accent ?? DEFAULT_ACCENT)}
            >
              <PersonaEditorialIndexDetails
                entry={entry}
                variant="panel"
                hasCoverCraft={!safeHref(entry.persona.coverUrl)}
                hasEdit={false}
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
