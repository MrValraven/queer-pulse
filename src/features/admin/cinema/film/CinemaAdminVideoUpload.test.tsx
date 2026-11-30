import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../../app/providers/MotionProvider";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { demoGetAdminCinemaTitle } from "../demo/cinemaAdminDemoTitles";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import type { CinemaVideoUploadState } from "../hooks/useCinemaAdminVideoUpload";
import { CinemaAdminVideoUpload } from "./CinemaAdminVideoUpload";

const mocks = vi.hoisted(() => {
  const initialState = { phase: "idle" } as CinemaVideoUploadState;
  return {
    state: initialState,
    start: vi.fn<(file: File) => void>(),
    cancel: vi.fn<() => void>(),
  };
});

vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
  }),
}));
vi.mock("../hooks/useCinemaAdminVideoUpload", () => ({
  useCinemaAdminVideoUpload: () => ({
    state: mocks.state,
    start: mocks.start,
    cancel: mocks.cancel,
  }),
}));

const FILM_FILE = new File(["bytes"], "film.mp4", { type: "video/mp4" });

function Providers({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}

function titleOf(overrides: Partial<AdminCinemaTitle>): AdminCinemaTitle {
  return {
    ...demoGetAdminCinemaTitle("demo-title-before-the-tide-turns"),
    ...overrides,
  };
}

function renderVideo(title: AdminCinemaTitle) {
  render(<CinemaAdminVideoUpload title={title} />, { wrapper: Providers });
}

function chooseVideoFile() {
  const input = document.querySelector<HTMLInputElement>("[data-video-file]");
  if (!input) throw new Error("no video file input");
  fireEvent.change(input, { target: { files: [FILM_FILE] } });
}

describe("CinemaAdminVideoUpload", () => {
  beforeEach(() => {
    resetCinemaAdminDemoStateForTests();
    mocks.state = { phase: "idle" };
    mocks.start.mockReset();
    mocks.cancel.mockReset();
  });

  it("shows progress while the video uploads", () => {
    mocks.state = { phase: "uploading", percent: 40 };
    renderVideo(titleOf({ status: "awaiting_upload" }));
    const progress = screen.getByRole("progressbar", {
      name: "admin:cinema.video.progressLabel",
    });
    expect(progress).toHaveAttribute("aria-valuenow", "40");
    fireEvent.click(
      screen.getByRole("button", { name: "admin:cinema.video.cancelCta" }),
    );
    expect(mocks.cancel).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "admin:cinema.video.uploadCta" }),
    ).toHaveAttribute("aria-disabled", "true");
  });

  it("disables the upload while Mux is processing", () => {
    renderVideo(titleOf({ status: "processing" }));
    expect(
      screen.getByText("admin:cinema.video.processing"),
    ).toBeInTheDocument();
    const uploadButton = screen.getByRole("button", {
      name: "admin:cinema.video.uploadCta",
    });
    expect(uploadButton).toHaveAttribute("aria-disabled", "true");
    chooseVideoFile();
    expect(mocks.start).not.toHaveBeenCalled();
  });

  it("names the failure and offers Upload video again", () => {
    mocks.state = {
      phase: "failed",
      failure: { key: "cinema:errors.muxUnavailable" },
    };
    renderVideo(titleOf({ status: "awaiting_upload" }));
    expect(
      screen.getByText(
        "admin:cinema.video.uploadFailed. cinema:errors.muxUnavailable",
      ),
    ).toBeInTheDocument();
    const uploadButton = screen.getByRole("button", {
      name: "admin:cinema.video.uploadCta",
    });
    expect(uploadButton).not.toHaveAttribute("aria-disabled");
    chooseVideoFile();
    expect(mocks.start).toHaveBeenCalledWith(FILM_FILE);
  });
});
