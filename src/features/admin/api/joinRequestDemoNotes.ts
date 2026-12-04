import type { JoinRequestDTO } from "../../auth/api/joinRequest.api";

type JoinRequestNoteFields = Pick<
  JoinRequestDTO,
  | "internalNote"
  | "internalNoteUpdatedAt"
  | "internalNoteUpdatedBy"
  | "internalNoteUpdatedByName"
>;

/**
 * The staff notes written in the demo during this browser session. The join
 * request fixture stays as written; the demo queue and sample lay these notes
 * over it on every read, so a saved note survives the refetch that follows a
 * save in both modes.
 */
const notesById = new Map<string, JoinRequestNoteFields>();

/** Keeps the note fields of a row the demo note editor saved. */
export function recordDemoJoinRequestNote(row: JoinRequestDTO): void {
  notesById.set(row.id, {
    internalNote: row.internalNote,
    internalNoteUpdatedAt: row.internalNoteUpdatedAt,
    internalNoteUpdatedBy: row.internalNoteUpdatedBy,
    internalNoteUpdatedByName: row.internalNoteUpdatedByName,
  });
}

/** A fixture row with this session's demo note laid over it. */
export function withDemoJoinRequestNote(row: JoinRequestDTO): JoinRequestDTO {
  const note = notesById.get(row.id);
  return note ? { ...row, ...note } : row;
}

/** Forgets every demo note. For specs, which share the module. */
export function resetDemoJoinRequestNotes(): void {
  notesById.clear();
}
