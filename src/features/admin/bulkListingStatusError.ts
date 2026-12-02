import {
  describeErrorToast,
  type ErrorToastCopy,
} from "../../shared/api/errorMessage";
import type { TFunction } from "../../shared/i18n/types";
import { bulkListingStatusRefusal } from "./staffActionRefusals";

/**
 * The error toast for a failed bulk status move. When the reviewer runs or
 * suggested any selected listing, the backend refuses the whole batch with
 * `LISTING_STATUS_SELF_REVIEW` and names those listings, so the toast says
 * how many caused it and that nothing moved. Any other failure keeps the
 * reason `describeErrorToast` finds.
 */
export function bulkListingStatusErrorToast(
  translate: TFunction,
  failedTitle: string,
  error: unknown,
): ErrorToastCopy {
  const refusal = bulkListingStatusRefusal(error);
  if (refusal) {
    return {
      title: failedTitle.replace(/\.$/, ""),
      detail: translate(refusal.key, { count: refusal.count }),
    };
  }
  return describeErrorToast(failedTitle, error);
}
