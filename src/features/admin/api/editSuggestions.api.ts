import { apiGet, apiPatch } from "../../../shared/api/client";
import type { MemberRefDTO } from "../../../shared/api/refs";

/** The 7 fields a member can flag as needing a correction, mirroring
 *  `SuggestEditField` in `marketing/api/useSuggestEdit.ts`, the member-facing
 *  submission side of this same feature. */
export type EditSuggestionField =
  | "hours"
  | "address"
  | "phone"
  | "website"
  | "description"
  | "attributes"
  | "other";

export type EditSuggestionStatus = "pending" | "accepted" | "dismissed";

/**
 * A member-submitted correction to a directory listing, as a moderator
 * triages it. `submittedBy` is nullable — the member who filed it may have
 * since been deleted/anonymised — same shape as `ListingDTO.submittedBy`.
 */
export interface EditSuggestionDTO {
  id: string;
  listingRef: string;
  listingName: string;
  field: EditSuggestionField;
  message: string;
  status: EditSuggestionStatus;
  submittedBy: MemberRefDTO | null;
  /** ISO 8601 timestamp. */
  createdAt: string;
  /** The member's typed replacement, written as it stands on a plain accept.
   *  `null` (or absent on an older fixture) when they described the problem
   *  without proposing a fix. */
  proposedValue?: string | null;
}

/** The server's cap on a typed replacement value (`ResolveEditSuggestionDto`). */
export const EDIT_SUGGESTION_OVERRIDE_MAX_LENGTH = 2000;

/** The fields an accepted suggestion writes to a listing column. `attributes`
 *  and `other` have no column, so a typed value has nowhere to go. */
const OVERRIDE_FIELDS: ReadonlySet<EditSuggestionField> = new Set([
  "hours",
  "address",
  "phone",
  "website",
  "description",
]);

/** True when a typed replacement value can be written for this field. */
export function isOverridableSuggestionField(
  field: EditSuggestionField,
): boolean {
  return OVERRIDE_FIELDS.has(field);
}

/** GET /admin/listings/edit-suggestions — Moderator/Admin only. Omit `status`
 *  to fetch every suggestion regardless of where it is in its lifecycle. */
export const getEditSuggestions = (status?: EditSuggestionStatus) =>
  apiGet<EditSuggestionDTO[]>(
    `/admin/listings/edit-suggestions${status ? `?status=${status}` : ""}`,
  );

/** PATCH /admin/listings/edit-suggestions/:id: accept or dismiss a
 *  suggestion. Moderator/Admin only. `value` is the admin's typed replacement
 *  on an accept; the backend answers 403 `EDIT_SUGGESTION_OVERRIDE_NEEDS_ADMIN`
 *  to anyone else who sends one. */
export const patchEditSuggestionStatus = (
  id: string,
  status: "accepted" | "dismissed",
  value?: string,
) =>
  apiPatch<EditSuggestionDTO>(`/admin/listings/edit-suggestions/${id}`, {
    status,
    ...(value ? { value } : {}),
  });
