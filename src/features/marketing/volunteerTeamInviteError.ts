import { ApiError } from "../../shared/api/client";
import type { TFunction } from "../../shared/i18n/types";

/** Mirrors `TEAM_INVITE_NOT_FOUND_CODE` in `volunteering.service.ts`. */
const TEAM_INVITE_NOT_FOUND_CODE = "TEAM_INVITE_NOT_FOUND";
/** Mirrors `OPPORTUNITY_CLOSED_CODE` in `volunteering.service.ts`. */
const OPPORTUNITY_CLOSED_CODE = "OPPORTUNITY_CLOSED";

function codeOf(error: ApiError): string | undefined {
  return (error.data as { code?: string } | null | undefined)?.code;
}

/** Member-facing copy for a failed team invite answer or a failed leave. The
 *  backend names the cause with a `code`; anything else is a plain failure. */
export function teamInviteErrorMessage(error: unknown, t: TFunction): string {
  if (error instanceof ApiError) {
    const code = codeOf(error);
    if (code === TEAM_INVITE_NOT_FOUND_CODE) {
      return t("marketing:volunteerTeam.error.inviteGone");
    }
    if (code === OPPORTUNITY_CLOSED_CODE) {
      return t("marketing:volunteerTeam.error.closed");
    }
  }
  return t("marketing:volunteerTeam.error.generic");
}
