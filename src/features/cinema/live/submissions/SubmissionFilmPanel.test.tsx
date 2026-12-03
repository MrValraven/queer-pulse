import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../../app/providers/MotionProvider";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaSubmissionMine,
} from "../../api/cinema.types";
import { cinemaQueryKeys } from "../../api/cinemaQueryKeys";
import type { CinemaSubmissionUploadState } from "../../upload/cinemaSubmissionUploads";
import { SubmissionFilmPanel } from "./SubmissionFilmPanel";

const mocks = vi.hoisted(() => ({
  upload: null as CinemaSubmissionUploadState | null,
  start: vi.fn<(submissionId: string, file: File) => void>(),
  showToast: vi.fn(),
  signature: "video",
}));

vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
  }),
}));
vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: true }),
}));
vi.mock("../../../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: mocks.showToast }),
}));
vi.mock("../../upload/useCinemaSubmissionUpload", () => ({
  useCinemaSubmissionUpload: () => mocks.upload,
  useStartCinemaSubmissionUpload: () => mocks.start,
}));
// The leading-bytes verdict is set per test; videoSignature.test.ts covers the
// byte checks themselves.
vi.mock("../../upload/videoSignature", () => ({
  readVideoSignature: () => Promise.resolve(mocks.signature),
}));

const OVER_20_GB_BYTES = 21474836481;

function submission(
  overrides: Partial<CinemaSubmissionMine> = {},
): CinemaSubmissionMine {
  return {
    id: "s1",
    status: "received",
    title: "Mar de Dentro",
    format: "documentary",
    posterUrl: null,
    openCall: null,
    persona: null,
    createdAt: "2026-11-01T10:00:00.000Z",
    decidedAt: null,
    decisionNote: null,
    video: NO_CINEMA_SUBMISSION_VIDEO,
    hasScreenerLink: false,
    ...overrides,
  };
}

function videoFile(size: number, type = "video/mp4"): File {
  const file = new File(["x"], "film.mp4", { type });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

function fileInputOf(container: HTMLElement): HTMLInputElement {
  const input = container.querySelector<HTMLInputElement>('input[type="file"]');
  if (!input) throw new Error("The panel renders no file input");
  return input;
}

function renderPanel(
  row: CinemaSubmissionMine,
  queryClient = new QueryClient(),
) {
  return render(<SubmissionFilmPanel submission={row} />, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <MotionProvider>{children}</MotionProvider>
      </QueryClientProvider>
    ),
  });
}

/** Reads the row from the demo cache, as the page does, so a saved link shows. */
function CachedPanel({ rowId }: { rowId: string }) {
  const { data } = useQuery<CinemaSubmissionMine[]>({
    queryKey: cinemaQueryKeys.submissionsMine(true),
    queryFn: () => [],
    staleTime: Infinity,
  });
  const row = data?.find((candidate) => candidate.id === rowId);
  return row ? <SubmissionFilmPanel submission={row} /> : null;
}

describe("SubmissionFilmPanel", () => {
  beforeEach(() => {
    mocks.upload = null;
    mocks.start.mockReset();
    mocks.showToast.mockReset();
    mocks.signature = "video";
  });

  it("shows No film yet with both actions for an open submission", () => {
    renderPanel(submission());
    expect(
      screen.getByText("cinema:live.submissions.film.noFilm"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("cinema:live.submissions.film.noFilmHint"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /cinema:live.submissions.film.uploadCta/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "cinema:live.submissions.film.addScreenerCta",
      }),
    ).toBeInTheDocument();
  });

  it("names a failed file's reason", () => {
    renderPanel(
      submission({
        video: {
          ...NO_CINEMA_SUBMISSION_VIDEO,
          status: "failed",
          failureReason: "cinema_video_too_long",
        },
      }),
    );
    expect(
      screen.getByText("cinema:live.submissions.film.failed"),
    ).toBeInTheDocument();
    expect(screen.getByText("cinema:errors.videoTooLong")).toBeInTheDocument();
  });

  it("names a file that has sound and no picture", () => {
    renderPanel(
      submission({
        video: {
          ...NO_CINEMA_SUBMISSION_VIDEO,
          status: "failed",
          failureReason: "cinema_video_no_picture",
        },
      }),
    );
    expect(
      screen.getByText("cinema:errors.videoNoPicture"),
    ).toBeInTheDocument();
  });

  it("shows no film actions once decided", () => {
    renderPanel(
      submission({
        status: "accepted",
        video: {
          ...NO_CINEMA_SUBMISSION_VIDEO,
          status: "ready",
          durationSeconds: 5400,
        },
      }),
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      screen.getByText("cinema:live.submissions.film.ready"),
    ).toBeInTheDocument();
  });

  it("shows no file button while the film file is processing", () => {
    renderPanel(
      submission({
        video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: "processing" },
      }),
    );
    expect(
      screen.getByText("cinema:live.submissions.film.processing"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", {
        name: /cinema:live.submissions.film.(uploadCta|replaceCta)/,
      }),
    ).not.toBeInTheDocument();
  });

  it("shows the blocker line for an invalid screener link", async () => {
    renderPanel(submission());
    await userEvent.click(
      screen.getByRole("button", {
        name: "cinema:live.submissions.film.addScreenerCta",
      }),
    );
    const dialog = await screen.findByRole("dialog");
    await userEvent.type(within(dialog).getByRole("textbox"), "http://vimeo");
    await userEvent.click(
      within(dialog).getByRole("button", {
        name: "cinema:live.submissions.film.screenerSaveCta",
      }),
    );
    expect(
      await within(dialog).findByText("cinema:live.submit.blocker.screener"),
    ).toBeInTheDocument();
  });

  it("refuses a file over 20 GB before any request", async () => {
    const { container } = renderPanel(submission());
    await userEvent.upload(fileInputOf(container), videoFile(OVER_20_GB_BYTES));
    expect(
      await screen.findByText("cinema:errors.videoTooLarge"),
    ).toBeInTheDocument();
    expect(mocks.start).not.toHaveBeenCalled();
  });

  it("replaces a ready file through a new upload", async () => {
    const { container } = renderPanel(
      submission({
        video: {
          ...NO_CINEMA_SUBMISSION_VIDEO,
          status: "ready",
          durationSeconds: 5400,
        },
      }),
    );
    expect(
      screen.getByRole("button", {
        name: /cinema:live.submissions.film.replaceCta/,
      }),
    ).toBeInTheDocument();
    const file = videoFile(4096);
    await userEvent.upload(fileInputOf(container), file);
    await waitFor(() => expect(mocks.start).toHaveBeenCalledWith("s1", file));
  });

  it("saves a screener link and shows it was added", async () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(cinemaQueryKeys.submissionsMine(true), [
      submission(),
    ]);
    render(<CachedPanel rowId="s1" />, {
      wrapper: ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
          <MotionProvider>{children}</MotionProvider>
        </QueryClientProvider>
      ),
    });
    expect(
      screen.queryByText("cinema:live.submissions.film.screenerAdded"),
    ).not.toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", {
        name: "cinema:live.submissions.film.addScreenerCta",
      }),
    );
    const dialog = await screen.findByRole("dialog");
    await userEvent.type(
      within(dialog).getByRole("textbox"),
      "https://vimeo.com/123456",
    );
    await userEvent.click(
      within(dialog).getByRole("button", {
        name: "cinema:live.submissions.film.screenerSaveCta",
      }),
    );
    await waitFor(() =>
      expect(
        screen.getByText("cinema:live.submissions.film.screenerAdded"),
      ).toBeInTheDocument(),
    );
    expect(mocks.showToast).toHaveBeenCalledWith(
      "cinema:live.submissions.film.screenerSaved",
      "success",
    );
  });

  it("shows the upload progress while a local upload runs", () => {
    mocks.upload = {
      submissionId: "s1",
      fileName: "film.mp4",
      byteSize: 4096,
      phase: "uploading",
      percent: 40,
      failure: null,
    };
    renderPanel(submission());
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(
      screen.queryByText("cinema:live.submissions.film.noFilm"),
    ).not.toBeInTheDocument();
  });
});

describe("SubmissionFilmPanel server state", () => {
  beforeEach(() => {
    mocks.upload = null;
  });

  it("names the upload failure when the server gives no reason", () => {
    renderPanel(
      submission({
        video: {
          ...NO_CINEMA_SUBMISSION_VIDEO,
          status: "failed",
          failureReason: null,
        },
      }),
    );
    expect(
      screen.getByText("cinema:live.submissions.film.failed"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("cinema:errors.videoUploadFailed"),
    ).toBeInTheDocument();
  });

  it("hides the awaiting line once this tab finished sending the file", () => {
    mocks.upload = {
      submissionId: "s1",
      fileName: "film.mp4",
      byteSize: 4096,
      phase: "finished",
      percent: 100,
      failure: null,
    };
    renderPanel(
      submission({
        video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: "awaiting_upload" },
      }),
    );
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(
      screen.queryByText("cinema:live.submissions.film.awaiting"),
    ).not.toBeInTheDocument();
  });

  it("shows the awaiting line when this tab started no upload", () => {
    renderPanel(
      submission({
        video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: "awaiting_upload" },
      }),
    );
    expect(
      screen.getByText("cinema:live.submissions.film.awaiting"),
    ).toBeInTheDocument();
  });
});

describe("SubmissionFilmPanel file checks", () => {
  beforeEach(() => {
    mocks.upload = null;
    mocks.start.mockReset();
    mocks.signature = "video";
  });

  it("refuses a file whose bytes are not a video before any request", async () => {
    mocks.signature = "not_video";
    const { container } = renderPanel(submission());
    await userEvent.upload(fileInputOf(container), videoFile(4096));
    expect(
      await screen.findByText("cinema:errors.videoNotAVideo"),
    ).toBeInTheDocument();
    expect(mocks.start).not.toHaveBeenCalled();
  });

  it("names the wrong type ahead of the bytes", async () => {
    mocks.signature = "not_video";
    const { container } = renderPanel(submission());
    await userEvent.upload(
      fileInputOf(container),
      videoFile(4096, "image/png"),
      { applyAccept: false },
    );
    expect(
      await screen.findByText("cinema:errors.videoWrongType"),
    ).toBeInTheDocument();
    expect(mocks.start).not.toHaveBeenCalled();
  });

  it("starts the upload when the bytes could not be read", async () => {
    mocks.signature = "unreadable";
    const { container } = renderPanel(submission());
    const file = videoFile(4096);
    await userEvent.upload(fileInputOf(container), file);
    await waitFor(() => expect(mocks.start).toHaveBeenCalledWith("s1", file));
  });
});
