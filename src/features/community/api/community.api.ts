import { apiPost } from "../../../shared/api/client";

// ── Backend DTOs ────────────────────────────────────────────────────────────
// Shapes the NestJS `community` domain accepts/returns
// (POST /changemakers/nominations): nominating a change maker from
// `ChangemakersPage`'s "Nominate them" form.

export interface CreateChangemakerNominationDto {
  nomineeName: string;
  /** The nominator's own words on why (COM-16) — the form's copy promises
   *  "a name and a sentence is enough to start"; this is that sentence. */
  reason: string;
  /** The nominee's profile slug when they were picked out of the member
   *  search (COM-18). Omitted when the nominee isn't a member here. The
   *  server resolves it and 400s on a slug that no longer points at an
   *  active member. */
  nomineeSlug?: string;
  /** Where else to find the nominee (COM-18) — a handle, a link, an email.
   *  Free text; omitted when the nominator left it blank. */
  nomineeContact?: string;
}

export interface ChangemakerNominationResponseDTO {
  id: string;
  nomineeName: string;
  reason: string | null;
  createdAt: string;
}

export const createChangemakerNomination = (
  dto: CreateChangemakerNominationDto,
) =>
  apiPost<ChangemakerNominationResponseDTO>("/changemakers/nominations", dto);
