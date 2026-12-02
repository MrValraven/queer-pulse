import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import {
  accountStepUpErrorCopy,
  cancelDeletionErrorCopy,
  deleteUploadErrorCopy,
  dsarSubmitErrorCopy,
  exportStartErrorCopy,
  pushDeviceRemoveErrorCopy,
  sessionRevokeErrorCopy,
  settingWriteErrorCopy,
  signOutEverywhereErrorCopy,
  signOutOthersErrorCopy,
} from "./settingsActionErrors";

const offline = new TypeError("Failed to fetch");

/** An `ApiError` carrying the backend's machine `code` (ENG-735). */
function coded(status: number, code: string): ApiError {
  return new ApiError(status, "Any wording at all", {
    statusCode: status,
    code,
    message: "Any wording at all",
  });
}

describe("settingWriteErrorCopy", () => {
  it("names the shared causes", () => {
    expect(settingWriteErrorCopy(offline).key).toBe(
      "shared:apiError.noConnection",
    );
    expect(settingWriteErrorCopy(new ApiError(401, "x")).key).toBe(
      "shared:apiError.signedOut",
    );
    expect(settingWriteErrorCopy(new ApiError(400, "x")).key).toBe(
      "shared:apiError.reasonInvalid",
    );
    expect(settingWriteErrorCopy(new ApiError(429, "x")).key).toBe(
      "shared:apiError.reasonRateLimited",
    );
    expect(settingWriteErrorCopy(new ApiError(500, "x")).key).toBe(
      "shared:apiError.serverFault",
    );
    expect(settingWriteErrorCopy(new ApiError(408, "x")).key).toBe(
      "shared:apiError.timedOut",
    );
  });
});

describe("accountStepUpErrorCopy", () => {
  it("reads REAUTH_REQUIRED as an expired confirmation", () => {
    expect(accountStepUpErrorCopy(coded(401, "REAUTH_REQUIRED")).key).toBe(
      "settings:accountAction.error.reauthExpired",
    );
  });

  it("tells the two 409s apart by code", () => {
    expect(accountStepUpErrorCopy(coded(409, "SOLE_ADMIN")).key).toBe(
      "settings:accountAction.error.onlyAdmin",
    );
    expect(
      accountStepUpErrorCopy(coded(409, "DELETION_ALREADY_SCHEDULED")).key,
    ).toBe("settings:accountAction.error.deletionAlreadyScheduled");
  });

  it("never reads the English message", () => {
    // The old sentence with no code is only a conflict: the wording carries
    // no meaning for the classifier.
    expect(
      accountStepUpErrorCopy(
        new ApiError(409, "A deletion request is already scheduled"),
      ).key,
    ).toBe("shared:apiError.reasonConflict");
  });

  it("names the status for an unknown code", () => {
    expect(accountStepUpErrorCopy(coded(409, "SOMETHING_NEW")).key).toBe(
      "shared:apiError.reasonConflict",
    );
    expect(accountStepUpErrorCopy(new ApiError(401, "x")).key).toBe(
      "shared:apiError.signedOut",
    );
  });

  it("falls back to the shared causes", () => {
    expect(accountStepUpErrorCopy(offline).key).toBe(
      "shared:apiError.noConnection",
    );
    expect(accountStepUpErrorCopy(new ApiError(500, "x")).key).toBe(
      "shared:apiError.serverFault",
    );
    expect(accountStepUpErrorCopy(new ApiError(429, "x")).key).toBe(
      "shared:apiError.reasonRateLimited",
    );
  });
});

describe("cancelDeletionErrorCopy", () => {
  it("names nothing pending and an erasure already running", () => {
    expect(cancelDeletionErrorCopy(coded(404, "NO_PENDING_DELETION")).key).toBe(
      "settings:accountAction.error.noPendingDeletion",
    );
    expect(
      cancelDeletionErrorCopy(coded(409, "DELETION_ALREADY_PROCESSING")).key,
    ).toBe("settings:accountAction.error.deletionProcessing");
  });

  it("falls back to the shared causes", () => {
    expect(cancelDeletionErrorCopy(offline).key).toBe(
      "shared:apiError.noConnection",
    );
    expect(cancelDeletionErrorCopy(new ApiError(502, "x")).key).toBe(
      "shared:apiError.serverFault",
    );
  });
});

describe("exportStartErrorCopy and dsarSubmitErrorCopy", () => {
  it("name the hourly throttle and the expired confirmation", () => {
    expect(exportStartErrorCopy(new ApiError(429, "x")).key).toBe(
      "settings:accountAction.error.exportRateLimited",
    );
    expect(dsarSubmitErrorCopy(new ApiError(429, "x")).key).toBe(
      "settings:accountAction.error.dsarRateLimited",
    );
    expect(exportStartErrorCopy(coded(401, "REAUTH_REQUIRED")).key).toBe(
      "settings:accountAction.error.reauthExpired",
    );
    expect(dsarSubmitErrorCopy(coded(401, "REAUTH_REQUIRED")).key).toBe(
      "settings:accountAction.error.reauthExpired",
    );
  });

  it("name an export category this version cannot build", () => {
    expect(
      exportStartErrorCopy(coded(400, "EXPORT_CATEGORY_UNKNOWN")).key,
    ).toBe("settings:accountAction.error.exportCategoryUnknown");
  });

  it("keep the restriction line ahead of the status lines", () => {
    const restricted = new ApiError(403, "Restricted", {
      code: "ACCOUNT_RESTRICTED",
    });
    expect(exportStartErrorCopy(restricted).key).toBe(
      "shared:apiError.accountRestricted",
    );
    expect(dsarSubmitErrorCopy(restricted).key).toBe(
      "shared:apiError.accountRestricted",
    );
  });

  it("fall back to the shared causes", () => {
    expect(exportStartErrorCopy(offline).key).toBe(
      "shared:apiError.noConnection",
    );
    expect(dsarSubmitErrorCopy(new ApiError(500, "x")).key).toBe(
      "shared:apiError.serverFault",
    );
    expect(dsarSubmitErrorCopy(new ApiError(400, "x")).key).toBe(
      "shared:apiError.reasonInvalid",
    );
  });
});

describe("sessionRevokeErrorCopy and pushDeviceRemoveErrorCopy", () => {
  it("name a session or device that is already gone", () => {
    expect(sessionRevokeErrorCopy(coded(404, "SESSION_NOT_FOUND")).key).toBe(
      "settings:sessions.error.notFound",
    );
    expect(sessionRevokeErrorCopy(new ApiError(404, "x")).key).toBe(
      "shared:apiError.notFound",
    );
    expect(pushDeviceRemoveErrorCopy(new ApiError(404, "x")).key).toBe(
      "settings:pushDevices.error.notFound",
    );
  });

  it("fall back to the shared causes", () => {
    expect(sessionRevokeErrorCopy(offline).key).toBe(
      "shared:apiError.noConnection",
    );
    expect(pushDeviceRemoveErrorCopy(new ApiError(429, "x")).key).toBe(
      "shared:apiError.reasonRateLimited",
    );
    expect(pushDeviceRemoveErrorCopy(new ApiError(500, "x")).key).toBe(
      "shared:apiError.serverFault",
    );
  });
});

describe("signOutOthersErrorCopy", () => {
  it("names a device whose session cannot be identified", () => {
    expect(signOutOthersErrorCopy(coded(401, "SESSION_UNIDENTIFIED")).key).toBe(
      "settings:sessions.error.sessionUnidentified",
    );
  });
});

describe("signOutEverywhereErrorCopy", () => {
  it("names a revoke the server could not complete", () => {
    expect(
      signOutEverywhereErrorCopy({
        ok: false,
        status: 503,
        code: "SESSIONS_NOT_REVOKED",
      }).key,
    ).toBe("settings:sessions.everywhere.error.notRevoked");
  });

  it("names a request that got no answer", () => {
    expect(
      signOutEverywhereErrorCopy({ ok: false, status: null, code: null }).key,
    ).toBe("settings:sessions.everywhere.error.noAnswer");
  });

  it("names a session here that already ended", () => {
    expect(
      signOutEverywhereErrorCopy({ ok: false, status: 401, code: null }).key,
    ).toBe("settings:sessions.everywhere.error.sessionEnded");
  });

  it("names a security check the client could not repair", () => {
    expect(
      signOutEverywhereErrorCopy({
        ok: false,
        status: 403,
        code: "CSRF_REJECTED",
      }).key,
    ).toBe("shared:apiError.securityCheck");
  });

  it("names other statuses by class, with the status", () => {
    expect(
      signOutEverywhereErrorCopy({ ok: false, status: 502, code: null }),
    ).toEqual({
      key: "settings:sessions.everywhere.error.serverFault",
      values: { status: 502 },
    });
    expect(
      signOutEverywhereErrorCopy({ ok: false, status: 429, code: null }),
    ).toEqual({
      key: "settings:sessions.everywhere.error.refused",
      values: { status: 429 },
    });
  });
});

describe("deleteUploadErrorCopy", () => {
  it("names a foreign upload, one still in use and a degraded check", () => {
    expect(deleteUploadErrorCopy(new ApiError(403, "Not yours")).key).toBe(
      "settings:uploads.delete.error.notYours",
    );
    expect(deleteUploadErrorCopy(new ApiError(409, "Still used")).key).toBe(
      "settings:uploads.delete.error.stillUsed",
    );
    expect(deleteUploadErrorCopy(new ApiError(503, "Degraded")).key).toBe(
      "settings:uploads.delete.error.unverified",
    );
  });

  it("falls back to the shared causes", () => {
    expect(deleteUploadErrorCopy(offline).key).toBe(
      "shared:apiError.noConnection",
    );
    expect(deleteUploadErrorCopy(new ApiError(500, "x")).key).toBe(
      "shared:apiError.serverFault",
    );
  });
});
