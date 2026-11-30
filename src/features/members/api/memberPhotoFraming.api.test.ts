import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import {
  MEMBER_PHOTO_FRAMING_ERROR_KEYS,
  memberPhotoFramingErrorOf,
  updateMemberPhotoFraming,
} from "./memberPhotoFraming.api";

/** `apiPatch` is mocked so the save can be asserted by the path it sends to. */
const apiPatchMock = vi.hoisted(() => vi.fn());

vi.mock("../../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  apiPatch: apiPatchMock,
}));

const savedFraming = { focusX: 0.25, focusY: 0.75, zoom: 2 };
const body = {
  avatarUrl: "https://api.example/files/avatars/u1/a.jpg",
  framing: savedFraming,
};

describe("the member photo framing save", () => {
  beforeEach(() => {
    apiPatchMock.mockReset();
    apiPatchMock.mockResolvedValue({ photoFraming: savedFraming });
  });

  it("sends the save to PATCH /profiles/me/photo-framing", async () => {
    await updateMemberPhotoFraming(body);
    expect(apiPatchMock).toHaveBeenCalledWith(
      "/profiles/me/photo-framing",
      body,
      undefined,
      expect.any(Function),
    );
  });

  it("answers the stored framing", async () => {
    await expect(updateMemberPhotoFraming(body)).resolves.toEqual({
      photoFraming: savedFraming,
    });
  });

  it("rejects a 200 whose photoFraming is not three finite numbers", async () => {
    await updateMemberPhotoFraming(body);
    const validate = apiPatchMock.mock.calls[0]?.[3] as (
      data: unknown,
    ) => unknown;
    expect(() => validate({})).toThrow();
    expect(() => validate({ photoFraming: null })).toThrow();
    expect(() =>
      validate({ photoFraming: { focusX: 0.5, focusY: "0.3", zoom: 1 } }),
    ).toThrow();
    expect(() =>
      validate({ photoFraming: { focusX: 0.5, focusY: 0.3, zoom: Infinity } }),
    ).toThrow();
    expect(validate({ photoFraming: savedFraming })).toEqual({
      photoFraming: savedFraming,
    });
  });
});

describe("the member photo framing error reasons", () => {
  it.each([
    [
      new ApiError(409, "x", { message: "x", code: "PHOTO_FRAMING_NO_PHOTO" }),
      "noPhoto",
    ],
    [
      new ApiError(409, "x", {
        message: "x",
        code: "PHOTO_FRAMING_PHOTO_CHANGED",
      }),
      "photoChanged",
    ],
    [new ApiError(409, "x"), "refused"],
    [
      new ApiError(404, "x", { message: "x", code: "PROFILE_NOT_FOUND" }),
      "notFound",
    ],
    [new ApiError(400, "x"), "invalid"],
    [new ApiError(401, "x"), "signedOut"],
    [
      new ApiError(403, "x", { message: "x", code: "UPLOAD_NOT_YOURS" }),
      "notYours",
    ],
    [new ApiError(403, "x"), "refused"],
    [
      new ApiError(403, "x", { message: "x", code: "SOMETHING_ELSE" }),
      "refused",
    ],
    [new ApiError(408, "x"), "unreachable"],
    [new ApiError(429, "x"), "rateLimited"],
    [new ApiError(503, "x"), "server"],
    [new ApiError(422, "x"), "server"],
    [new TypeError("Failed to fetch"), "unreachable"],
  ])("names %s as %s", (error, reason) => {
    expect(memberPhotoFramingErrorOf(error, { isOffline: false }).reason).toBe(
      reason,
    );
  });

  it("reports offline first", () => {
    expect(
      memberPhotoFramingErrorOf(new ApiError(500, "x"), { isOffline: true })
        .reason,
    ).toBe("offline");
  });

  it("keeps the HTTP status for the refused copy", () => {
    expect(
      memberPhotoFramingErrorOf(new ApiError(418, "x"), { isOffline: false })
        .status,
    ).toBe(418);
  });

  it("gives every reason a catalog key", () => {
    for (const key of Object.values(MEMBER_PHOTO_FRAMING_ERROR_KEYS)) {
      expect(key).toMatch(
        /^members:directory\.preview\.reposition\.error\.[a-zA-Z]+$/,
      );
    }
  });
});
