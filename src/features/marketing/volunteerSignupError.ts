import { ApiError } from "../../shared/api/client";
import type { TFunction } from "../../shared/i18n/types";
import { causeLine } from "./marketingErrorCopy";

/** The backend's `code` for a sign-up refused because the opportunity has
 *  closed. Mirrors `OPPORTUNITY_CLOSED_CODE` in `volunteering.service.ts`. */
const OPPORTUNITY_CLOSED_CODE = "OPPORTUNITY_CLOSED";

/** The backend's `code` for a sign-up or an accept refused because every spot
 *  is taken. Mirrors `OPPORTUNITY_FULL_CODE` in `volunteering.service.ts`. */
const OPPORTUNITY_FULL_CODE = "OPPORTUNITY_FULL";

function codeOf(error: ApiError): string | undefined {
  return (error.data as { code?: string } | null | undefined)?.code;
}

/** Map a failed signup to member-facing copy. A 409 is one of three cases: the
 *  opportunity has closed or is full (each read from the structured `code`),
 *  or the member is already signed up (read from the message). */
export function signupErrorMessage(error: unknown, t: TFunction): string {
  if (error instanceof ApiError && error.status === 409) {
    const code = codeOf(error);
    if (code === OPPORTUNITY_CLOSED_CODE) {
      return t("marketing:volunteerDetail.error.closed");
    }
    if (code === OPPORTUNITY_FULL_CODE) {
      return t("marketing:volunteerDetail.error.full");
    }
    if (/already/i.test(error.message)) {
      return t("marketing:volunteerDetail.error.alreadySignedUp");
    }
    if (/full/i.test(error.message)) {
      return t("marketing:volunteerDetail.error.full");
    }
    return t("marketing:volunteerDetail.error.alreadyOrFull");
  }
  return t("marketing:volunteerDetail.error.generic");
}

/** ENG-703. Map a failed accept or decline on the applicants dashboard. A
 *  409 is either every spot already taken (the `OPPORTUNITY_FULL` code) or an
 *  application someone else already decided; anything else falls through to
 *  the shared cause lines. */
export function decideSignupErrorMessage(error: unknown, t: TFunction): string {
  if (error instanceof ApiError && error.status === 409) {
    return codeOf(error) === OPPORTUNITY_FULL_CODE
      ? t("marketing:volunteerManage.decide.full")
      : t("marketing:volunteerManage.decide.alreadyDecided");
  }
  return causeLine(error, t);
}
