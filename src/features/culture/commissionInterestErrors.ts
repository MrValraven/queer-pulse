import {
  causeErrorKey,
  type CauseErrorOverrides,
} from "../../shared/api/causeErrorKey";
import type { TFunction } from "../../shared/i18n/types";

/**
 * `POST /commissions/interest`: 409 `COMMISSION_INTEREST_ALREADY_PENDING` is
 * interest this member already registered for the same commission. A 429
 * (the route throttle) and every other failure read the shared cause lines.
 */
export const COMMISSION_INTEREST_OVERRIDES: CauseErrorOverrides = {
  COMMISSION_INTEREST_ALREADY_PENDING:
    "culture:commissionInterest.cause.alreadyPending",
};

/** The cause line for a failed commission interest, for an inline alert. */
export function commissionInterestCauseLine(
  error: unknown,
  t: TFunction,
): string {
  const cause = causeErrorKey(error, COMMISSION_INTEREST_OVERRIDES);
  return t(cause.key, cause.values);
}
