import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type Mock,
} from "vitest";
import type { VjClipDTO } from "../../../shared/contracts/vj";
import { ApiError } from "../../../shared/api/client";
import {
  UPLOAD_STALL_TIMEOUT_MS,
  isUploadTransferTimedOut,
} from "../../../shared/upload/uploadTransfer";
import { confirmUpload, requestUpload } from "../../members/api/uploads.api";
import { setVjClipPreview } from "../api/vj.api";
import { demoSetVjClipPreview } from "../demo/vjDemoStore";
import { makeVjPreview, type VjMadePreview } from "./vjPreview";
import { attachVjPreview, makeAndAttachVjPreview } from "./vjPreviewUpload";
import { VjUploadFailure } from "./vjUploadFailure";

vi.mock("../../members/api/uploads.api", () => ({
  requestUpload: vi.fn(),
  confirmUpload: vi.fn(),
}));
vi.mock("../api/vj.api", () => ({
  createVjClip: vi.fn(),
  setVjClipPreview: vi.fn(),
}));
vi.mock("../demo/vjDemoStore", () => ({
  demoSetVjClipPreview: vi.fn(),
}));
vi.mock("./vjPreview", () => ({
  makeVjPreview: vi.fn(),
}));

const CLIP_ID = "6f1c2a7e-0b8d-4f43-9d0e-1f2a3b4c5d6e";
const PREVIEW_KEY =
  "vj-previews/0d9a0d0e-5a39-4f0e-8a51-0a1b2c3d4e5f/5e8f7a6b-4c3d-4b2a-9f1e-0d9c8b7a6f5e.webm";
const UPLOAD_URL = "https://storage.example/upload?signature=abc";

function madePreview(): VjMadePreview {
  return {
    blob: new Blob([new Uint8Array(4096)], { type: "video/webm" }),
    contentType: "video/webm",
  };
}

const SAVED_CLIP = { id: CLIP_ID } as VjClipDTO;

type FakePutOutcome = { status: number } | "network" | "stall";

interface FakeRequest {
  withCredentials: boolean;
  open: Mock;
  setRequestHeader: Mock;
  send: Mock;
}

/** Stands in for XMLHttpRequest: every PUT answers with `outcome`, and the
 *  requests built are returned for assertions. */
function stubXhr(outcome: FakePutOutcome): FakeRequest[] {
  const requests: FakeRequest[] = [];
  class FakeXhr {
    status = 0;
    withCredentials = true;
    upload: { onprogress: ((event: ProgressEvent) => void) | null } = {
      onprogress: null,
    };
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    onabort: (() => void) | null = null;
    ontimeout: (() => void) | null = null;
    open = vi.fn();
    setRequestHeader = vi.fn();
    abort = vi.fn();
    send = vi.fn(() => {
      if (outcome === "stall") return;
      queueMicrotask(() => {
        if (outcome === "network") {
          this.onerror?.();
          return;
        }
        this.status = outcome.status;
        this.onload?.();
      });
    });
    constructor() {
      requests.push(this);
    }
  }
  vi.stubGlobal("XMLHttpRequest", FakeXhr);
  return requests;
}

const originalCreateObjectUrl = Object.getOwnPropertyDescriptor(
  URL,
  "createObjectURL",
);
const originalRevokeObjectUrl = Object.getOwnPropertyDescriptor(
  URL,
  "revokeObjectURL",
);
const createObjectUrl = vi.fn<(object: Blob | MediaSource) => string>();
const revokeObjectUrl = vi.fn<(url: string) => void>();

/** Puts a URL static back as the test setup left it. */
function restoreUrlStatic(
  name: "createObjectURL" | "revokeObjectURL",
  original: PropertyDescriptor | undefined,
) {
  if (original) Object.defineProperty(URL, name, original);
  else Reflect.deleteProperty(URL, name);
}

beforeEach(() => {
  vi.mocked(requestUpload).mockReset().mockResolvedValue({
    uploadUrl: UPLOAD_URL,
    key: PREVIEW_KEY,
  });
  vi.mocked(confirmUpload).mockReset().mockResolvedValue(undefined);
  vi.mocked(setVjClipPreview).mockReset().mockResolvedValue(SAVED_CLIP);
  vi.mocked(demoSetVjClipPreview).mockReset().mockReturnValue(SAVED_CLIP);
  vi.mocked(makeVjPreview).mockReset().mockResolvedValue(madePreview());
  createObjectUrl.mockReset().mockReturnValue("blob:demo-preview");
  revokeObjectUrl.mockReset();
  URL.createObjectURL = createObjectUrl;
  URL.revokeObjectURL = revokeObjectUrl;
});

afterEach(() => {
  restoreUrlStatic("createObjectURL", originalCreateObjectUrl);
  restoreUrlStatic("revokeObjectURL", originalRevokeObjectUrl);
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("attachVjPreview", () => {
  it("presigns vj_preview with the recorded type and size, PUTs, then attaches the key", async () => {
    const requests = stubXhr({ status: 200 });
    const preview = madePreview();
    const clip = await attachVjPreview({
      clipId: CLIP_ID,
      preview,
      isDemoMode: false,
      signal: new AbortController().signal,
    });
    expect(requestUpload).toHaveBeenCalledWith(
      "vj_preview",
      "video/webm",
      4096,
    );
    expect(requests).toHaveLength(1);
    const [request] = requests;
    expect(request?.open).toHaveBeenCalledWith("PUT", UPLOAD_URL);
    expect(request?.setRequestHeader).toHaveBeenCalledWith(
      "Content-Type",
      "video/webm",
    );
    expect(request?.send).toHaveBeenCalledWith(preview.blob);
    expect(request?.withCredentials).toBe(false);
    expect(setVjClipPreview).toHaveBeenCalledWith(CLIP_ID, {
      previewStorageKey: PREVIEW_KEY,
    });
    expect(confirmUpload).toHaveBeenCalledWith(PREVIEW_KEY);
    const [confirmOrder = 0] =
      vi.mocked(confirmUpload).mock.invocationCallOrder;
    const [saveOrder = 0] =
      vi.mocked(setVjClipPreview).mock.invocationCallOrder;
    expect(confirmOrder).toBeGreaterThan(0);
    expect(confirmOrder).toBeLessThan(saveOrder);
    expect(clip).toBe(SAVED_CLIP);
  });

  it.each([
    [422, "UPLOAD_CONTENT_MISMATCH", "VJ_UPLOAD_CONTENT_MISMATCH"],
    [404, "UPLOAD_NOT_FOUND", "VJ_UPLOAD_MISSING"],
  ])(
    "answers a %i %s confirm refusal as %s on the preview field and saves nothing",
    async (status, confirmCode, vjCode) => {
      stubXhr({ status: 200 });
      vi.mocked(confirmUpload).mockRejectedValue(
        new ApiError(status, "refused", { code: confirmCode }),
      );
      const error: unknown = await attachVjPreview({
        clipId: CLIP_ID,
        preview: madePreview(),
        isDemoMode: false,
        signal: new AbortController().signal,
      }).then(
        () => null,
        (reason: unknown) => reason,
      );
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).status).toBe(status);
      expect((error as ApiError).data).toEqual({
        code: vjCode,
        field: "previewStorageKey",
      });
      expect(setVjClipPreview).not.toHaveBeenCalled();
    },
  );

  it("does not confirm a preview whose PUT failed", async () => {
    stubXhr({ status: 403 });
    await attachVjPreview({
      clipId: CLIP_ID,
      preview: madePreview(),
      isDemoMode: false,
      signal: new AbortController().signal,
    }).catch(() => undefined);
    expect(confirmUpload).not.toHaveBeenCalled();
  });

  it("names a failed PUT as VJ_UPLOAD_PUT_FAILED", async () => {
    stubXhr({ status: 403 });
    const error: unknown = await attachVjPreview({
      clipId: CLIP_ID,
      preview: madePreview(),
      isDemoMode: false,
      signal: new AbortController().signal,
    }).then(
      () => null,
      (reason: unknown) => reason,
    );
    expect(error).toBeInstanceOf(VjUploadFailure);
    expect((error as VjUploadFailure).code).toBe("VJ_UPLOAD_PUT_FAILED");
    expect(setVjClipPreview).not.toHaveBeenCalled();
  });

  it("names a PUT with no answer as VJ_UPLOAD_PUT_FAILED", async () => {
    stubXhr("network");
    const error: unknown = await attachVjPreview({
      clipId: CLIP_ID,
      preview: madePreview(),
      isDemoMode: false,
      signal: new AbortController().signal,
    }).then(
      () => null,
      (reason: unknown) => reason,
    );
    expect((error as VjUploadFailure).code).toBe("VJ_UPLOAD_PUT_FAILED");
  });

  it("fails a PUT that stalls as VJ_UPLOAD_PUT_FAILED with the timeout as its cause", async () => {
    vi.useFakeTimers();
    stubXhr("stall");
    const pending = attachVjPreview({
      clipId: CLIP_ID,
      preview: madePreview(),
      isDemoMode: false,
      signal: new AbortController().signal,
    }).then(
      () => null,
      (reason: unknown) => reason,
    );
    await vi.advanceTimersByTimeAsync(UPLOAD_STALL_TIMEOUT_MS);
    const error: unknown = await pending;
    expect((error as VjUploadFailure).code).toBe("VJ_UPLOAD_PUT_FAILED");
    expect(isUploadTransferTimedOut(error)).toBe(true);
    expect(confirmUpload).not.toHaveBeenCalled();
    expect(setVjClipPreview).not.toHaveBeenCalled();
  });

  it("stops the PUT with an AbortError when the caller's signal aborts", async () => {
    const requests = stubXhr("stall");
    const controller = new AbortController();
    const pending = attachVjPreview({
      clipId: CLIP_ID,
      preview: madePreview(),
      isDemoMode: false,
      signal: controller.signal,
    }).then(
      () => null,
      (reason: unknown) => reason,
    );
    await vi.waitFor(() => expect(requests).toHaveLength(1));
    controller.abort();
    const error: unknown = await pending;
    expect(error).toBeInstanceOf(DOMException);
    expect((error as DOMException).name).toBe("AbortError");
    expect(confirmUpload).not.toHaveBeenCalled();
  });

  it("attaches a blob URL in demo", async () => {
    const requests = stubXhr({ status: 200 });
    const preview = madePreview();
    const clip = await attachVjPreview({
      clipId: CLIP_ID,
      preview,
      isDemoMode: true,
      signal: new AbortController().signal,
    });
    expect(createObjectUrl).toHaveBeenCalledWith(preview.blob);
    expect(demoSetVjClipPreview).toHaveBeenCalledWith(CLIP_ID, {
      previewUrl: "blob:demo-preview",
    });
    expect(clip).toBe(SAVED_CLIP);
    expect(requestUpload).not.toHaveBeenCalled();
    expect(confirmUpload).not.toHaveBeenCalled();
    expect(requests).toHaveLength(0);
  });

  it("revokes the demo blob URL when the demo store refuses", async () => {
    const refusal = new Error("VJ_CLIP_NOT_FOUND");
    vi.mocked(demoSetVjClipPreview).mockImplementation(() => {
      throw refusal;
    });
    await expect(
      attachVjPreview({
        clipId: CLIP_ID,
        preview: madePreview(),
        isDemoMode: true,
        signal: new AbortController().signal,
      }),
    ).rejects.toBe(refusal);
    expect(revokeObjectUrl).toHaveBeenCalledWith("blob:demo-preview");
  });
});

describe("makeAndAttachVjPreview", () => {
  it("reports recording, uploading and saving in order", async () => {
    stubXhr({ status: 200 });
    const stages: string[] = [];
    vi.mocked(makeVjPreview).mockImplementation(() => {
      stages.push("makeVjPreview");
      return Promise.resolve(madePreview());
    });
    vi.mocked(requestUpload).mockImplementation(() => {
      stages.push("presign");
      return Promise.resolve({ uploadUrl: UPLOAD_URL, key: PREVIEW_KEY });
    });
    vi.mocked(setVjClipPreview).mockImplementation(() => {
      stages.push("setVjClipPreview");
      return Promise.resolve(SAVED_CLIP);
    });
    const input = { kind: "gif" as const, bytes: new Blob(["GIF89a"]) };
    const signal = new AbortController().signal;
    await makeAndAttachVjPreview({
      clipId: CLIP_ID,
      input,
      isDemoMode: false,
      signal,
      onStage: (stage) => stages.push(stage),
    });
    expect(makeVjPreview).toHaveBeenCalledWith(input, signal);
    expect(stages).toEqual([
      "recording",
      "makeVjPreview",
      "uploading",
      "presign",
      "saving",
      "setVjClipPreview",
    ]);
  });

  it("passes a preview failure through untouched", async () => {
    const failure = new VjUploadFailure("VJ_PREVIEW_UNSUPPORTED");
    vi.mocked(makeVjPreview).mockRejectedValue(failure);
    await expect(
      makeAndAttachVjPreview({
        clipId: CLIP_ID,
        input: { kind: "gif", bytes: new Blob(["GIF89a"]) },
        isDemoMode: false,
        signal: new AbortController().signal,
        onStage: () => undefined,
      }),
    ).rejects.toBe(failure);
    expect(requestUpload).not.toHaveBeenCalled();
  });
});
