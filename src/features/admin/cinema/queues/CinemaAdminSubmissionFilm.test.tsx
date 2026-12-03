import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { StrictMode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../../test/TestProviders";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type AdminCinemaSubmission,
} from "../../../cinema/api/cinema.types";
import {
  getCinemaAdminDemoState,
  resetCinemaAdminDemoStateForTests,
} from "../demo/cinemaAdminDemoStore";
import { CinemaAdminAcceptDialog } from "./CinemaAdminAcceptDialog";
import { MotionProvider } from "../../../../app/providers/MotionProvider";
import { CinemaAdminSubmissionFilm } from "./CinemaAdminSubmissionFilm";
import {
  CinemaAdminSubmissionFilmChips,
  cinemaAdminAcceptBlockOf,
} from "./CinemaAdminSubmissionFilmChips";
import { CinemaAdminSubmissionPlayerDialog } from "./CinemaAdminSubmissionPlayerDialog";
import { CinemaAdminSubmissions } from "./CinemaAdminSubmissions";

// Copy keys read as themselves until the catalog task lands.
vi.mock("../../../../shared/i18n/useTranslation", async (importOriginal) => {
  const original =
    await importOriginal<
      typeof import("../../../../shared/i18n/useTranslation")
    >();
  return {
    ...original,
    useTranslation: () => ({
      ...original.useTranslation(),
      t: (key: string) => key,
    }),
  };
});

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
});

function demoSubmissionTitled(title: string): AdminCinemaSubmission {
  const submission = getCinemaAdminDemoState().submissions.find(
    (row) => row.title === title,
  );
  if (!submission) throw new Error(`no demo submission titled ${title}`);
  return submission;
}

function renderFilmOf(title: string) {
  return render(
    <TestProviders initialEntries={["/admin/cinema?tab=submissions"]}>
      <CinemaAdminSubmissionFilm submission={demoSubmissionTitled(title)} />
    </TestProviders>,
  );
}

const WATCH_CTA = "admin:cinema.submissions.film.watchCta";

describe("Cinema console: submission film (demo)", () => {
  it("offers Watch the file only for a ready file still on the submission", () => {
    const ready = renderFilmOf("Tidewater Sundays");
    expect(screen.getByRole("button", { name: WATCH_CTA })).toBeInTheDocument();
    ready.unmount();
    const moved = renderFilmOf("The Lighthouse Choir");
    expect(screen.queryByRole("button", { name: WATCH_CTA })).toBeNull();
    expect(
      screen.getByText("admin:cinema.submissions.film.movedNote"),
    ).toBeInTheDocument();
    moved.unmount();
    renderFilmOf("Soft Machines");
    expect(screen.queryByRole("button", { name: WATCH_CTA })).toBeNull();
    expect(
      screen.getByText("admin:cinema.submissions.film.processingNotice"),
    ).toBeInTheDocument();
  });

  it("opens the staff player for a ready file", async () => {
    renderFilmOf("Tidewater Sundays");
    fireEvent.click(screen.getByRole("button", { name: WATCH_CTA }));
    expect(
      await screen.findByRole("dialog", {
        name: "admin:cinema.submissionPlayer.title",
      }),
    ).toBeInTheDocument();
  });

  it("names a failed file's reason", () => {
    renderFilmOf("Letters to a Quiet Harbour");
    expect(
      screen.getByText("cinema:errors.videoProcessingFailed"),
    ).toBeInTheDocument();
  });

  it("falls back to the upload failed text for a failed file with no reason", () => {
    const failed = demoSubmissionTitled("Letters to a Quiet Harbour");
    failed.video = { ...failed.video, status: "failed", failureReason: null };
    renderFilmOf("Letters to a Quiet Harbour");
    expect(
      screen.getByText("cinema:errors.videoUploadFailed"),
    ).toBeInTheDocument();
  });

  it("does not flag No film yet while the file is being prepared", () => {
    const noLink = { hasScreenerLink: false } as const;
    const awaitingVideo = {
      ...demoSubmissionTitled("Soft Machines").video,
      status: "awaiting_upload",
    } as const;
    const awaiting = render(
      <TestProviders>
        <CinemaAdminSubmissionFilmChips
          row={{ ...noLink, video: awaitingVideo }}
        />
      </TestProviders>,
    );
    expect(
      screen.queryByText("admin:cinema.submissions.film.noFilm"),
    ).toBeNull();
    awaiting.unmount();
    render(
      <TestProviders>
        <CinemaAdminSubmissionFilmChips
          row={{
            ...noLink,
            video: { ...awaitingVideo, status: "none" },
          }}
        />
      </TestProviders>,
    );
    expect(
      screen.getByText("admin:cinema.submissions.film.noFilm"),
    ).toBeInTheDocument();
  });

  it("mirrors the server's accept rules for the film", () => {
    const video = demoSubmissionTitled("Soft Machines").video;
    const blockOf = (
      status: "none" | "awaiting_upload" | "processing" | "ready" | "failed",
      hasScreenerLink: boolean,
    ) =>
      cinemaAdminAcceptBlockOf({
        video: { ...video, status },
        hasScreenerLink,
      });
    expect(blockOf("processing", true)).toBe("preparing");
    expect(blockOf("processing", false)).toBe("preparing");
    expect(blockOf("awaiting_upload", false)).toBe("preparing");
    expect(blockOf("awaiting_upload", true)).toBeNull();
    expect(blockOf("ready", false)).toBeNull();
    expect(blockOf("none", true)).toBeNull();
    expect(blockOf("failed", true)).toBeNull();
    expect(blockOf("none", false)).toBe("noFilm");
    expect(blockOf("failed", false)).toBe("noFilm");
  });

  it("shows the staff player under StrictMode's double mount", async () => {
    render(
      <StrictMode>
        <TestProviders>
          <MotionProvider>
            <CinemaAdminSubmissionPlayerDialog
              submission={demoSubmissionTitled("Tidewater Sundays")}
              onClose={() => undefined}
            />
          </MotionProvider>
        </TestProviders>
      </StrictMode>,
    );
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog.querySelector("img")).not.toBeNull());
  });

  it("marks a submission with no film yet in the list", async () => {
    // Every open demo submission has a ready file, a file on its way or a
    // screener link, so this one loses its processing file: with neither a
    // file nor a link it has no film yet.
    demoSubmissionTitled("Soft Machines").video = {
      ...NO_CINEMA_SUBMISSION_VIDEO,
    };
    render(
      <TestProviders initialEntries={["/admin/cinema?tab=submissions"]}>
        <CinemaAdminSubmissions />
      </TestProviders>,
    );
    const softMachinesRow = (await screen.findByText("Soft Machines")).closest(
      "li",
    );
    if (!softMachinesRow) throw new Error("no row for Soft Machines");
    expect(
      within(softMachinesRow).getByText("admin:cinema.submissions.film.noFilm"),
    ).toBeInTheDocument();
    const cinderblockRow = screen.getByText("Cinderblock Summer").closest("li");
    if (!cinderblockRow) throw new Error("no row for Cinderblock Summer");
    expect(
      within(cinderblockRow).queryByText(
        "admin:cinema.submissions.film.noFilm",
      ),
    ).toBeNull();
    expect(
      within(cinderblockRow).getByText(
        "admin:cinema.submissions.film.linkOnly",
      ),
    ).toBeInTheDocument();
  });

  it("locks the draft film on for a ready file", () => {
    render(
      <TestProviders initialEntries={["/admin/cinema?tab=submissions"]}>
        <CinemaAdminAcceptDialog
          submission={demoSubmissionTitled("Tidewater Sundays")}
          onClose={() => undefined}
        />
      </TestProviders>,
    );
    const draftCheck = screen.getByRole("button", {
      name: /admin:cinema\.accept\.createDraft/,
    });
    expect(draftCheck).toHaveAttribute("aria-pressed", "true");
    expect(draftCheck).toBeDisabled();
    expect(
      screen.getByText("admin:cinema.accept.fileNeedsDraft"),
    ).toBeVisible();
  });

  it("leaves the draft film optional for a screener link", () => {
    render(
      <TestProviders initialEntries={["/admin/cinema?tab=submissions"]}>
        <CinemaAdminAcceptDialog
          submission={demoSubmissionTitled("Cinderblock Summer")}
          onClose={() => undefined}
        />
      </TestProviders>,
    );
    expect(
      screen.getByRole("button", { name: /admin:cinema\.accept\.createDraft/ }),
    ).toBeEnabled();
    expect(screen.queryByText("admin:cinema.accept.fileNeedsDraft")).toBeNull();
  });

  it("keeps the screener link a new tab without the opener", () => {
    renderFilmOf("Cinderblock Summer");
    const link = screen.getByRole("link", {
      name: /admin:cinema\.submissions\.openScreener/,
    });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
