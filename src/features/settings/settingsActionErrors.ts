import {
  CSRF_REJECTED_CODE,
  causeErrorKey,
  SHARED_CAUSE_KEY,
  type CauseErrorCopy,
  type CauseErrorOverrides,
} from "../../shared/api/causeErrorKey";
import type { UnversionedPostResult } from "../../shared/api/client";

/**
 * The cause lines for the member's own account writes: sessions, devices,
 * uploads, and the step-up gated lifecycle actions (deactivate, deletion,
 * export, data request). These are writes on the member's own account, so a
 * moderation restriction never applies (no `NotRestrictedGuard` on these
 * routes); signed out, a failed step-up, a throttle, a server fault and no
 * connection do. Statuses and machine codes come from queerpulse-backend
 * `account/account.service.ts`, `account/account.controller.ts`,
 * `my-media/my-media.service.ts` and `push/push.service.ts`.
 */

/** A plain own-account setting write (a toggle, a preference): no feature
 *  lines, just the shared causes. */
export function settingWriteErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error);
}

/**
 * ENG-735: the machine `code` on each `AccountService` refusal
 * (queerpulse-backend `account/account.constants.ts`, `ACCOUNT_ERROR_CODE`),
 * each with the one line that names its cause. Read from `ApiError.data.code`
 * through `causeErrorKey`, never from the English message. A code missing
 * here (an older or newer backend) falls through to the shared line for its
 * status, which still names what is known: a lost session, a conflict, a
 * missing item or a server fault.
 */
export const ACCOUNT_REFUSAL_KEY_BY_CODE: CauseErrorOverrides = {
  // 401: the step-up token is missing, unknown, expired or already spent.
  // Kept apart from the shared 401 line, which would read as a lost session.
  REAUTH_REQUIRED: "settings:accountAction.error.reauthExpired",
  // 409: the member is the last active admin.
  SOLE_ADMIN: "settings:accountAction.error.onlyAdmin",
  // 409: a deletion request is already open.
  DELETION_ALREADY_SCHEDULED:
    "settings:accountAction.error.deletionAlreadyScheduled",
  // 409: the erasure job has claimed the request.
  DELETION_ALREADY_PROCESSING:
    "settings:accountAction.error.deletionProcessing",
  // 404: a cancel found nothing pending.
  NO_PENDING_DELETION: "settings:accountAction.error.noPendingDeletion",
  // 404: the member's own account row is gone (deleted mid-request).
  ACCOUNT_NOT_FOUND: "settings:accountAction.error.accountNotFound",
  // 400: an export named a category this version cannot build.
  EXPORT_CATEGORY_UNKNOWN: "settings:accountAction.error.exportCategoryUnknown",
  // 404: the session was already signed out, or never was this member's.
  SESSION_NOT_FOUND: "settings:sessions.error.notFound",
  // 401: this device's access token names no session, so "sign out other
  // devices" cannot tell which device to keep.
  SESSION_UNIDENTIFIED: "settings:sessions.error.sessionUnidentified",
};

/**
 * Deactivate and request-deletion: step-up gated, refused for the last admin
 * and for a second open deletion request. Every refusal is told apart by its
 * code (see `ACCOUNT_REFUSAL_KEY_BY_CODE`).
 */
export function accountStepUpErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, ACCOUNT_REFUSAL_KEY_BY_CODE);
}

/** `DELETE /account/deletion-request`: `NO_PENDING_DELETION` (404) when
 *  nothing is pending, `DELETION_ALREADY_PROCESSING` (409) once the erasure
 *  job has claimed the account. */
export function cancelDeletionErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, ACCOUNT_REFUSAL_KEY_BY_CODE);
}

/** `POST /account/export`: step-up gated, throttled to 3 per hour (the
 *  throttler's 429 carries no code, so it is matched by status). */
export function exportStartErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, {
    ...ACCOUNT_REFUSAL_KEY_BY_CODE,
    429: "settings:accountAction.error.exportRateLimited",
  });
}

/** `POST /account/dsar`: step-up gated, throttled to 5 per hour. */
export function dsarSubmitErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, {
    ...ACCOUNT_REFUSAL_KEY_BY_CODE,
    429: "settings:accountAction.error.dsarRateLimited",
  });
}

/** `DELETE /account/sessions/:id`: `SESSION_NOT_FOUND` (404) when the
 *  session is already gone. */
export function sessionRevokeErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, ACCOUNT_REFUSAL_KEY_BY_CODE);
}

/** `DELETE /account/sessions` ("sign out the other devices"):
 *  `SESSION_UNIDENTIFIED` (401) when this device's token names no session. */
export function signOutOthersErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, ACCOUNT_REFUSAL_KEY_BY_CODE);
}

/** The code `POST /auth/logout-all` sends when the database revoke failed
 *  (503). This device stays signed in so the member can retry (SEC-155). */
export const SESSIONS_NOT_REVOKED_CODE = "SESSIONS_NOT_REVOKED";

/**
 * SEC-155: the line for a "sign out everywhere" that did not confirm. Every
 * one says what is known about the other devices, since this control is
 * what a member reaches for when they fear someone else is in the account.
 *  - `SESSIONS_NOT_REVOKED`: the revoke failed, nothing was signed out.
 *  - no answer (`status: null`): nothing came back, nothing is confirmed.
 *  - 401 (after one refresh): this device's own session already ended.
 *  - a stale security token the client could not repair: reload.
 *  - any other status: named by its class, with the status.
 */
export function signOutEverywhereErrorCopy(
  result: Extract<UnversionedPostResult, { ok: false }>,
): CauseErrorCopy {
  if (result.code === SESSIONS_NOT_REVOKED_CODE) {
    return { key: "settings:sessions.everywhere.error.notRevoked" };
  }
  if (result.status === null) {
    return { key: "settings:sessions.everywhere.error.noAnswer" };
  }
  if (result.status === 401) {
    return { key: "settings:sessions.everywhere.error.sessionEnded" };
  }
  if (result.code === CSRF_REJECTED_CODE) {
    return { key: SHARED_CAUSE_KEY.securityCheck };
  }
  if (result.status >= 500) {
    return {
      key: "settings:sessions.everywhere.error.serverFault",
      values: { status: result.status },
    };
  }
  return {
    key: "settings:sessions.everywhere.error.refused",
    values: { status: result.status },
  };
}

/** `DELETE /push/subscriptions/:id`: 404 when the device is already removed. */
export function pushDeviceRemoveErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, {
    404: "settings:pushDevices.error.notFound",
  });
}

/** `DELETE /me/media`: 403 an upload that is not the member's, 409 one that
 *  is still used somewhere (its references travel in the body), 503 when the
 *  reference check is degraded and the backend refuses rather than risk a live
 *  image. */
export function deleteUploadErrorCopy(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, {
    403: "settings:uploads.delete.error.notYours",
    409: "settings:uploads.delete.error.stillUsed",
    503: "settings:uploads.delete.error.unverified",
  });
}
