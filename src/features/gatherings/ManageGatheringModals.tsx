import { EditDetailsModal } from "./EditDetailsModal";
import type { GatheringDetailsDraft } from "./editDetailsDraft";
import { MessageAttendeesModal } from "./MessageAttendeesModal";
import {
  SeriesEditScopeModal,
  type SeriesScopePromptMode,
} from "./SeriesEditScopeModal";
import type { SeriesScope } from "./api/events.api";

/** Which this-vs-future prompt is open, if any (MSG-10). See
 *  `SeriesScopePromptMode` for what each mode asks. */
export type SeriesScopeModalMode = SeriesScopePromptMode | null;

/**
 * Every modal the manage dashboard can raise, in one place: edit details, the
 * recurring-series this-vs-future prompt, and the announcement composer.
 * Purely a shell: each modal owns its own state, and every decision about
 * what to do with the result stays on the page.
 */
export function ManageGatheringModals({
  slug,
  editInitial,
  onCloseEdit,
  onSaveEdit,
  seriesScopeMode,
  onChooseSeriesScope,
  onCloseSeriesScope,
  isMessageOpen,
  attendeeCount,
  onCloseMessage,
}: {
  /** The gathering the announcement is sent to. */
  slug: string;
  /** The edit modal's starting draft, or null when it isn't open. */
  editInitial: GatheringDetailsDraft | null;
  onCloseEdit: () => void;
  onSaveEdit: (draft: GatheringDetailsDraft) => Promise<number | null>;
  seriesScopeMode: SeriesScopeModalMode;
  onChooseSeriesScope: (scope: SeriesScope) => void;
  onCloseSeriesScope: () => void;
  isMessageOpen: boolean;
  /** The composer's "Send to N" count; `null` while the roster loads. */
  attendeeCount: number | null;
  onCloseMessage: () => void;
}) {
  return (
    <>
      {editInitial && (
        <EditDetailsModal
          initial={editInitial}
          onClose={onCloseEdit}
          onSave={onSaveEdit}
        />
      )}

      {seriesScopeMode && (
        <SeriesEditScopeModal
          mode={seriesScopeMode}
          onChoose={onChooseSeriesScope}
          onClose={onCloseSeriesScope}
        />
      )}

      {isMessageOpen && (
        <MessageAttendeesModal
          slug={slug}
          attendeeCount={attendeeCount}
          onClose={onCloseMessage}
        />
      )}
    </>
  );
}
