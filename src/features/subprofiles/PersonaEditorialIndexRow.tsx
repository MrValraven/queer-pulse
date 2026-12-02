import { useId, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { KIND_LABEL_KEYS, personaNameBesideCraft } from "./subprofile-kinds";
import { accentStyle, DEFAULT_ACCENT } from "./subprofilePresence.data";
import { SubprofileOwnerBadges } from "./SubprofileOwnerBadges";
import { PersonaEditorialIndexCover } from "./PersonaEditorialIndexCover";
import { PersonaEditorialIndexEditButton } from "./PersonaEditorialIndexEditButton";
import type { EditorialIndexEntry } from "./PersonaEditorialIndexEntries";
import styles from "./PersonaEditorialIndex.module.css";

/**
 * One entry in the editorial index: number, name at display size, craft and
 * tagline, the whole row a link to the persona page.
 *
 * Split layout: a resting pointer (`onPointerRest`, hover intent lives in the
 * parent) or keyboard focus (`onFocusActivate`, immediate) hands this row the
 * preview, and the active row carries `aria-current`. Stacked layout: the row
 * shows its own cover thumbnail and needs no hover at all.
 *
 * Owner controls are siblings of the link, placed beside it, so every
 * persona's Edit is its own Tab stop in both layouts.
 */
export function PersonaEditorialIndexRow({
  entry,
  isActive,
  isStacked,
  onPointerRest,
  onPointerLeave,
  onFocusActivate,
}: {
  entry: EditorialIndexEntry;
  isActive: boolean;
  isStacked: boolean;
  onPointerRest: (personaId: string) => void;
  onPointerLeave: () => void;
  onFocusActivate: (personaId: string) => void;
}) {
  const { t } = useTranslation();
  const nameId = useId();
  const { persona, number, href, editableId, ownerStatus } = entry;
  const accent = persona.accent ?? DEFAULT_ACCENT;
  const name = personaNameBesideCraft({
    displayName: persona.displayName,
    kind: persona.kind,
    ownerName: persona.ownerName,
  });
  const handlePointerMove = (event: PointerEvent) => {
    if (isStacked || isActive || event.pointerType !== "mouse") return;
    onPointerRest(persona.id);
  };

  return (
    <li
      className={styles.row}
      data-active={isActive}
      data-has-owner={Boolean(editableId)}
      style={accentStyle(accent)}
    >
      <Link
        to={href}
        className={styles.rowLink}
        aria-current={isActive ? "true" : undefined}
        onPointerEnter={handlePointerMove}
        onPointerMove={handlePointerMove}
        onPointerLeave={onPointerLeave}
        onFocus={() => onFocusActivate(persona.id)}
      >
        {isStacked ? (
          <span className={styles.rowThumb}>
            <PersonaEditorialIndexCover persona={persona} variant="thumb" />
          </span>
        ) : (
          <span className={styles.rowNumber} aria-hidden>
            {number}
          </span>
        )}
        <span className={styles.rowText}>
          {isStacked && (
            <span className={styles.rowEyebrow} aria-hidden>
              {number}
            </span>
          )}
          <span id={nameId} className={styles.rowName}>
            {name}
          </span>
          <span className={styles.rowMeta}>
            <span className={styles.rowCraft}>
              {t(KIND_LABEL_KEYS[persona.kind])}
            </span>
            {persona.tagline && (
              <span className={styles.rowTagline}>{persona.tagline}</span>
            )}
          </span>
          {ownerStatus && (
            <SubprofileOwnerBadges
              status={ownerStatus}
              compact
              className={styles.ownerBadges}
            />
          )}
        </span>
        <FiArrowUpRight className={styles.rowArrow} aria-hidden />
      </Link>
      {editableId && (
        <div className={styles.rowOwner}>
          <PersonaEditorialIndexEditButton
            subprofileId={editableId}
            describedById={nameId}
            size="sm"
          />
        </div>
      )}
    </li>
  );
}
