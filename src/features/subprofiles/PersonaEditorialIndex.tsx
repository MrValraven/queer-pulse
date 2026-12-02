import { useRef, useState } from "react";
import { routes } from "../../app/routeMap";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type {
  PublicSubprofileView,
  SubprofileOwnerMeta,
} from "./api/subprofiles.adapters";
import { buildEditorialIndexEntries } from "./PersonaEditorialIndexEntries";
import { PersonaEditorialIndexFeature } from "./PersonaEditorialIndexFeature";
import {
  useEditorialIndexHoverIntent,
  useEditorialIndexLayout,
} from "./PersonaEditorialIndexHooks";
import { PersonaEditorialIndexPreview } from "./PersonaEditorialIndexPreview";
import { PersonaEditorialIndexRow } from "./PersonaEditorialIndexRow";
import styles from "./PersonaEditorialIndex.module.css";

/** What the editorial index needs to render a profile's personas. */
export interface PersonaEditorialIndexProps {
  /** The personas to list, already scoped to what the viewer may see. */
  personas: PublicSubprofileView[];
  /** Slug of the profile the personas are shown on. */
  ownerSlug: string;
  /** The viewer is the profile's owner. */
  isSelf: boolean;
  /** The owner is previewing their profile as a visitor: no owner controls. */
  previewing: boolean;
  /** Whether the owner is offered the "Manage your personas" link. */
  canAddPersona: boolean;
  /** Owner-only fields (id, status) per persona slug; self view only. */
  ownerMetaBySlug?: Map<string, SubprofileOwnerMeta>;
}

/**
 * The "Also working as" personas as a magazine table of contents. Numbered rows set the name at display size.
 *
 * - Split (fine hover pointer and a wide container): a sticky panel beside the
 *   list previews the active persona, the first by default. A resting pointer
 *   or keyboard focus on a row makes it active.
 * - Stacked (touch, pen, or a narrow container): each row carries a small
 *   cover of its own and nothing depends on hover.
 * - One persona: a single wide feature with the cover beside the text.
 */
export function PersonaEditorialIndex({
  personas,
  ownerSlug,
  isSelf,
  previewing,
  canAddPersona,
  ownerMetaBySlug,
}: PersonaEditorialIndexProps) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const layout = useEditorialIndexLayout(rootRef);
  const isStacked = layout === "stacked";
  // Keyed by id: two personas on one profile can share a slug.
  const [activeId, setActiveId] = useState<string | null>(null);
  const hoverIntent = useEditorialIndexHoverIntent(setActiveId);

  const entries = buildEditorialIndexEntries({
    personas,
    ownerSlug,
    isSelf,
    isPreviewing: previewing,
    ownerMetaBySlug,
  });
  const activeEntry =
    entries.find((entry) => entry.persona.id === activeId) ?? entries[0];
  if (!activeEntry) return null;
  const isSingle = entries.length === 1;

  const focusActivate = (personaId: string) => {
    hoverIntent.cancel();
    setActiveId(personaId);
  };

  const manageLink = isSelf && canAddPersona && (
    <div className={styles.manage}>
      <Button variant="ghost" size="md" to={routes.subprofilesDashboard}>
        {t("subprofiles:alsoAs.manage")}
      </Button>
    </div>
  );

  if (isSingle) {
    return (
      <div ref={rootRef} className={styles.index} data-layout="single">
        <PersonaEditorialIndexFeature entry={activeEntry} />
        {manageLink}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={styles.index} data-layout={layout}>
      <div className={styles.listColumn}>
        <ol
          className={styles.list}
          data-density={entries.length > 4 ? "compact" : "regular"}
        >
          {entries.map((entry) => (
            <PersonaEditorialIndexRow
              key={entry.persona.id}
              entry={entry}
              isActive={
                !isStacked && entry.persona.id === activeEntry.persona.id
              }
              isStacked={isStacked}
              onPointerRest={hoverIntent.schedule}
              onPointerLeave={hoverIntent.cancel}
              onFocusActivate={focusActivate}
            />
          ))}
        </ol>
        {manageLink}
      </div>
      {!isStacked && (
        <PersonaEditorialIndexPreview
          entries={entries}
          activeId={activeEntry.persona.id}
          onPointerEnter={hoverIntent.cancel}
        />
      )}
    </div>
  );
}
