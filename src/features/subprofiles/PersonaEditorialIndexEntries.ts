import type {
  PublicSubprofileView,
  SubprofileOwnerMeta,
} from "./api/subprofiles.adapters";
import type { SubprofileStatus, Visibility } from "./api/subprofiles.api";
import { personaHrefWithOwnerFallback } from "./personaLinks.data";
import {
  canEditPersona,
  editorialIndexNumber,
} from "./PersonaEditorialIndex.data";

/** Everything one persona needs to render anywhere in the editorial index,
 *  resolved once so the rows, the preview and the single feature agree. */
export interface EditorialIndexEntry {
  persona: PublicSubprofileView;
  /** "01", "02"… by list position. */
  number: string;
  href: string;
  /** The owner's stored value in self view, else the public one. */
  visibility: Visibility;
  /** Present only when the viewer may edit this persona. */
  editableId?: string;
  /** Owner view only: the draft/published status for the badge. */
  ownerStatus?: SubprofileStatus;
}

export function buildEditorialIndexEntries({
  personas,
  ownerSlug,
  isSelf,
  isPreviewing,
  ownerMetaBySlug,
}: {
  personas: PublicSubprofileView[];
  ownerSlug: string;
  isSelf: boolean;
  isPreviewing: boolean;
  ownerMetaBySlug?: Map<string, SubprofileOwnerMeta>;
}): EditorialIndexEntry[] {
  return personas.map((persona, position) => {
    const ownerMeta = ownerMetaBySlug?.get(persona.slug);
    const canEdit = canEditPersona(persona, { isSelf, isPreviewing });
    return {
      persona,
      number: editorialIndexNumber(position),
      href: personaHrefWithOwnerFallback(persona, ownerSlug),
      visibility: ownerMeta?.visibility ?? persona.visibility,
      editableId: canEdit ? (ownerMeta?.id ?? persona.id) : undefined,
      ownerStatus: canEdit ? ownerMeta?.status : undefined,
    };
  });
}
