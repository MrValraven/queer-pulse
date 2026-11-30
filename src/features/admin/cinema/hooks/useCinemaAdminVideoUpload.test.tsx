import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import {
  CinemaMuxUploadError,
  type CinemaMuxUploadOptions,
  type uploadCinemaVideo,
} from "../../api/cinemaMuxUpload";
import { useCinemaAdminVideoUpload } from "./useCinemaAdminVideoUpload";

const mocks = vi.hoisted(() => ({
  upload: vi.fn<typeof uploadCinemaVideo>(),
  refresh: vi.fn<(titleId: string) => Promise<unknown>>(),
  guard: vi.fn<(options: unknown) => void>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock("../../../../shared/hooks/useUnsavedChangesGuard", () => ({
  useUnsavedChangesGuard: (options: unknown) => mocks.guard(options),
}));
vi.mock("../../api/cinemaMuxUpload", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/cinemaMuxUpload")>()),
  uploadCinemaVideo: (options: CinemaMuxUploadOptions) => mocks.upload(options),
}));
vi.mock("../../api/cinemaAdminTitles.api", () => ({
  refreshAdminCinemaTitle: (titleId: string) => mocks.refresh(titleId),
}));

const FILE = new File(["bytes"], "film.mp4", { type: "video/mp4" });
const REFRESHED = { id: "title-1", status: "processing" } as AdminCinemaTitle;

interface FakeUpload {
  promise: Promise<void>;
  abort: ReturnType<typeof vi.fn>;
  resolve: () => void;
  reject: (reason: unknown) => void;
  onProgress: (percent: number) => void;
}

function fakeUpload(): FakeUpload {
  let resolve: () => void = () => undefined;
  let reject: (reason: unknown) => void = () => undefined;
  const promise = new Promise<void>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  const upload: FakeUpload = {
    promise,
    abort: vi.fn(),
    resolve,
    reject,
    onProgress: () => undefined,
  };
  mocks.upload.mockImplementationOnce((options) => {
    upload.onProgress = options.onProgress;
    return { promise, abort: upload.abort };
  });
  return upload;
}

function setup() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return {
    client,
    ...renderHook(() => useCinemaAdminVideoUpload("title-1"), { wrapper }),
  };
}

describe("useCinemaAdminVideoUpload", () => {
  beforeEach(() => {
    mocks.upload.mockReset();
    mocks.refresh.mockReset();
    mocks.guard.mockReset();
    mocks.refresh.mockResolvedValue(REFRESHED);
  });

  it("goes uploading, finishing, then idle and refreshes the film", async () => {
    const upload = fakeUpload();
    let answerRefresh: (title: AdminCinemaTitle) => void = () => undefined;
    mocks.refresh.mockReturnValue(
      new Promise<AdminCinemaTitle>((resolve) => {
        answerRefresh = resolve;
      }),
    );
    const { result, client } = setup();
    act(() => result.current.start(FILE));
    expect(result.current.state).toEqual({ phase: "uploading", percent: 0 });
    act(() => upload.onProgress(60));
    expect(result.current.state).toEqual({ phase: "uploading", percent: 60 });
    expect(mocks.guard).toHaveBeenLastCalledWith(
      expect.objectContaining({ active: true }),
    );
    await act(async () => {
      upload.resolve();
      await upload.promise;
    });
    await waitFor(() =>
      expect(result.current.state).toEqual({ phase: "finishing" }),
    );
    await act(async () => {
      answerRefresh(REFRESHED);
      await Promise.resolve();
    });
    await waitFor(() =>
      expect(result.current.state).toEqual({ phase: "idle" }),
    );
    expect(mocks.refresh).toHaveBeenCalledWith("title-1");
    expect(
      client.getQueryData(["cinema", "admin", "title", false, "title-1"]),
    ).toBe(REFRESHED);
    expect(mocks.guard).toHaveBeenLastCalledWith(
      expect.objectContaining({ active: false }),
    );
  });

  it("names the cause when the PUT fails and lets staff start again", async () => {
    const failing = fakeUpload();
    const { result } = setup();
    act(() => result.current.start(FILE));
    await act(async () => {
      failing.reject(new CinemaMuxUploadError("put", 403));
      await failing.promise.catch(() => undefined);
    });
    await waitFor(() => expect(result.current.state.phase).toBe("failed"));
    expect(result.current.state).toEqual({
      phase: "failed",
      failure: { key: "shared:apiError.forbidden" },
    });
    const retry = fakeUpload();
    act(() => result.current.start(FILE));
    expect(result.current.state).toEqual({ phase: "uploading", percent: 0 });
    await act(async () => {
      retry.resolve();
      await retry.promise;
    });
    await waitFor(() =>
      expect(result.current.state).toEqual({ phase: "idle" }),
    );
    expect(mocks.upload).toHaveBeenCalledTimes(2);
  });

  it("aborts the upload when the editor unmounts", () => {
    const upload = fakeUpload();
    const { result, unmount } = setup();
    act(() => result.current.start(FILE));
    unmount();
    expect(upload.abort).toHaveBeenCalledTimes(1);
  });

  it("aborts on cancel and reads the cancellation", async () => {
    const upload = fakeUpload();
    upload.abort.mockImplementation(() =>
      upload.reject(new CinemaMuxUploadError("put", null, true)),
    );
    const { result } = setup();
    act(() => result.current.start(FILE));
    act(() => result.current.cancel());
    await waitFor(() => expect(result.current.state.phase).toBe("failed"));
    expect(result.current.state).toEqual({
      phase: "failed",
      failure: { key: "admin:cinema.video.uploadCancelled" },
    });
  });

  it("ignores a second start while an upload runs", () => {
    fakeUpload();
    const { result } = setup();
    act(() => result.current.start(FILE));
    act(() => result.current.start(FILE));
    expect(mocks.upload).toHaveBeenCalledTimes(1);
  });
});
