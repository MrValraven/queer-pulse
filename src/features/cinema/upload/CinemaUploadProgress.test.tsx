import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../app/providers/MotionProvider";
import type { CinemaSubmissionUploadState } from "./cinemaSubmissionUploads";
import { CinemaUploadProgress } from "./CinemaUploadProgress";

const mocks = vi.hoisted(() => ({
  state: null as CinemaSubmissionUploadState | null,
  retry: vi.fn<(submissionId: string) => void>(),
  cancel: vi.fn<(submissionId: string) => void>(),
}));

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
  }),
}));
vi.mock("./cinemaSubmissionUploads", () => ({
  readCinemaSubmissionUpload: () => mocks.state,
  subscribeCinemaSubmissionUploads: () => () => undefined,
  startCinemaSubmissionUpload: vi.fn(),
  retryCinemaSubmissionUpload: mocks.retry,
  cancelCinemaSubmissionUpload: mocks.cancel,
}));

function Providers({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}

function uploadState(
  overrides: Partial<CinemaSubmissionUploadState>,
): CinemaSubmissionUploadState {
  return {
    submissionId: "s1",
    fileName: "film.mp4",
    byteSize: 4096,
    phase: "uploading",
    percent: 0,
    failure: null,
    ...overrides,
  };
}

function renderProgress() {
  return render(<CinemaUploadProgress submissionId="s1" />, {
    wrapper: Providers,
  });
}

describe("CinemaUploadProgress", () => {
  beforeEach(() => {
    mocks.state = null;
    mocks.retry.mockReset();
    mocks.cancel.mockReset();
  });

  it("keeps an empty live region without an upload in this tab", () => {
    renderProgress();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("announces the preparing line inside the live region", () => {
    mocks.state = uploadState({ phase: "preparing" });
    renderProgress();
    expect(screen.getByRole("status")).toHaveTextContent(
      "cinema:live.upload.preparing",
    );
  });

  it("shows the percent and the paused line", () => {
    mocks.state = uploadState({ phase: "paused", percent: 42 });
    renderProgress();
    const progress = screen.getByRole("progressbar", {
      name: "cinema:live.upload.progressLabel",
    });
    expect(progress).toHaveAttribute("aria-valuenow", "42");
    expect(screen.getByText("cinema:live.upload.paused")).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "cinema:live.upload.cancelCta" }),
    );
    expect(mocks.cancel).toHaveBeenCalledWith("s1");
  });

  it("offers Retry the upload after a failure", () => {
    mocks.state = uploadState({
      phase: "failed",
      percent: 60,
      failure: { key: "cinema:errors.videoUploadFailed" },
    });
    renderProgress();
    expect(screen.getByText("cinema:live.upload.failed")).toBeInTheDocument();
    expect(
      screen.getByText("cinema:errors.videoUploadFailed"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "cinema:live.upload.cancelCta" }),
    ).not.toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "cinema:live.upload.retryCta" }),
    );
    expect(mocks.retry).toHaveBeenCalledWith("s1");
  });
});
