import { useId } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { safeHref } from "../../shared/lib/safeHref";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { KIND_LABEL_KEYS, personaNameBesideCraft } from "./subprofile-kinds";
import { PersonaFoundingBadge } from "./PersonaFoundingBadge";
import { SubprofileOwnerBadges } from "./SubprofileOwnerBadges";
import { PersonaEditorialIndexEditButton } from "./PersonaEditorialIndexEditButton";
import type { EditorialIndexEntry } from "./PersonaEditorialIndexEntries";
import { PersonaEditorialIndexFacts } from "./PersonaEditorialIndexFacts";
import styles from "./PersonaEditorialIndex.module.css";

/**
 * One persona's text block: craft, name, handle and Open to connect, bio, the
 * Featured and Availability facts, then Visit and, outside the side panel, the owner's Edit. The side
 * preview renders one per persona in a single grid cell (so the panel keeps
 * the tallest one's height and never jumps); the single-persona feature
 * renders one at a larger size with the tagline as a standfirst.
 *
 * The CSS staggers the direct children by position, so the lines settle in
 * one after another each time a block becomes the active one.
 */
export function PersonaEditorialIndexDetails({
  entry,
  variant,
  hasCoverCraft,
  hasEdit = true,
}: {
  entry: EditorialIndexEntry;
  variant: "panel" | "feature";
  /** A colour plate already sets the craft large, so the eyebrow skips it. */
  hasCoverCraft: boolean;
  /** Whether the owner's Edit sits in this block. The side panel leaves it
   *  out because the active persona's row already carries one. */
  hasEdit?: boolean;
}) {
  const { t } = useTranslation();
  const headingId = useId();
  const { persona, href, visibility, editableId, ownerStatus } = entry;
  const isFeature = variant === "feature";
  const isOpen = visibility === "open";
  const hasMeta = Boolean(persona.handle) || isOpen || Boolean(ownerStatus);
  const hasEyebrow = !hasCoverCraft || persona.isFoundingArtist;
  return (
    <>
      {hasEyebrow && (
        <p className={styles.detailsCraft}>
          {!hasCoverCraft && <span>{t(KIND_LABEL_KEYS[persona.kind])}</span>}
          <PersonaFoundingBadge
            subprofileId={persona.id}
            isFoundingArtist={persona.isFoundingArtist}
          />
        </p>
      )}
      <h3
        id={headingId}
        className={isFeature ? styles.featureName : styles.detailsName}
      >
        {personaNameBesideCraft({
          displayName: persona.displayName,
          kind: persona.kind,
          ownerName: persona.ownerName,
        })}
      </h3>
      {isFeature && persona.tagline && (
        <p className={styles.featureTagline}>{persona.tagline}</p>
      )}
      {hasMeta && (
        <p className={styles.detailsMeta}>
          {persona.handle && <span>@{persona.handle}</span>}
          {isOpen && (
            <span className={styles.detailsOpen}>
              <span className={styles.detailsOpenDot} aria-hidden />
              {t("shared:visibilityBadge.open")}
            </span>
          )}
          {ownerStatus && (
            <SubprofileOwnerBadges
              status={ownerStatus}
              compact
              className={styles.ownerBadges}
            />
          )}
        </p>
      )}
      {persona.bio && <p className={styles.detailsBio}>{persona.bio}</p>}
      <PersonaEditorialIndexFacts
        persona={persona}
        featuredHref={safeHref(persona.featured?.url)}
      />
      <div className={styles.detailsActions}>
        <Button
          variant="primary"
          size="md"
          to={href}
          aria-describedby={headingId}
        >
          {t("subprofiles:alsoAs.viewPersona")}
          <FiArrowRight aria-hidden />
        </Button>
        {editableId && hasEdit && (
          <PersonaEditorialIndexEditButton
            subprofileId={editableId}
            describedById={headingId}
          />
        )}
      </div>
    </>
  );
}
