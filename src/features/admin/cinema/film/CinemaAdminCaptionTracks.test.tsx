import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../../app/providers/MotionProvider";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { demoGetAdminCinemaTitle } from "../demo/cinemaAdminDemoTitles";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { CinemaAdminCaptionTracks } from "./CinemaAdminCaptionTracks";

const mocks = vi.hoisted(() => ({
  upload: vi.fn<(file: File, demoMode: boolean) => Promise<string>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: true }),
}));
vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
  }),
}));
vi.mock("../../api/cinemaCaptionUpload", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/cinemaCaptionUpload")>()),
  uploadCinemaCaptionFile: (file: File, demoMode: boolean) =>
    mocks.upload(file, demoMode),
}));

// English (en, plain), Português do Brasil (pt-BR, CC) and a pending French.
const THUNDER_ID = "demo-title-a-quiet-kind-of-thunder";

function Providers({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return (
    <QueryClientProvider client={client}>
      <MotionProvider>{children}</MotionProvider>
    </QueryClientProvider>
  );
}

function renderTracks(title: AdminCinemaTitle) {
  render(<CinemaAdminCaptionTracks title={title} />, { wrapper: Providers });
}

async function openAddDialog(): Promise<HTMLElement> {
  fireEvent.click(
    screen.getByRole("button", { name: "admin:cinema.captions.addCta" }),
  );
  return screen.findByRole("dialog", { name: "admin:cinema.captions.addCta" });
}

function fill(dialog: HTMLElement, language: string, label: string) {
  fireEvent.change(
    within(dialog).getByLabelText("admin:cinema.captions.language"),
    { target: { value: language } },
  );
  fireEvent.change(
    within(dialog).getByLabelText("admin:cinema.captions.label"),
    { target: { value: label } },
  );
}

function choose(dialog: HTMLElement, file: File) {
  fireEvent.change(
    within(dialog).getByLabelText("admin:cinema.captions.file"),
    {
      target: { files: [file] },
    },
  );
}

function pressAdd(dialog: HTMLElement) {
  fireEvent.click(
    within(dialog).getByRole("button", {
      name: "admin:cinema.captions.addCta",
    }),
  );
}

describe("CinemaAdminCaptionTracks (demo)", () => {
  beforeEach(() => {
    resetCinemaAdminDemoStateForTests();
    mocks.upload.mockReset();
    mocks.upload.mockResolvedValue("demo-captions/es.vtt");
  });

  it("refuses an SRT file before uploading", async () => {
    renderTracks(demoGetAdminCinemaTitle(THUNDER_ID));
    const dialog = await openAddDialog();
    fill(dialog, "es", "Español");
    choose(
      dialog,
      new File(["1\n00:00:01,000 --> 00:00:02,000\nOlá\n"], "subs.srt", {
        type: "application/x-subrip",
      }),
    );
    expect(
      await within(dialog).findByText(
        "admin:cinema.captions.problem.wrongType",
      ),
    ).toBeInTheDocument();
    pressAdd(dialog);
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("refuses a second track for the same language and CC flag", async () => {
    renderTracks(demoGetAdminCinemaTitle(THUNDER_ID));
    const dialog = await openAddDialog();
    fill(dialog, "en", "English again");
    choose(
      dialog,
      new File(["WEBVTT\n\n00:01.000 --> 00:02.000\nHi\n"], "en.vtt", {
        type: "text/vtt",
      }),
    );
    expect(
      await within(dialog).findByText("admin:cinema.captions.duplicate"),
    ).toBeInTheDocument();
    pressAdd(dialog);
    expect(mocks.upload).not.toHaveBeenCalled();
    // The closed-caption kind of the same language is a different track.
    fireEvent.click(
      within(dialog).getByLabelText("admin:cinema.captions.closedCaptions"),
    );
    await waitFor(() =>
      expect(
        within(dialog).queryByText("admin:cinema.captions.duplicate"),
      ).not.toBeInTheDocument(),
    );
  });

  it("shows a pending track and its errored reason", () => {
    const thunder = demoGetAdminCinemaTitle(THUNDER_ID);
    renderTracks({
      ...thunder,
      captionTracks: [
        {
          id: "track-pending",
          language: "fr",
          label: "Français",
          isClosedCaptions: false,
          status: "pending",
          errorMessage: null,
          updatedAt: "2026-11-30T10:00:00.000Z",
        },
        {
          id: "track-errored",
          language: "de",
          label: "Deutsch",
          isClosedCaptions: true,
          status: "errored",
          errorMessage: "Mux could not read the cue timings on line 14.",
          updatedAt: "2026-11-30T10:00:00.000Z",
        },
      ],
    });
    const rows = screen.getAllByRole("listitem");
    const pendingRow = rows.find((row) =>
      row.textContent?.includes("Français"),
    );
    const erroredRow = rows.find((row) => row.textContent?.includes("Deutsch"));
    if (!pendingRow || !erroredRow) throw new Error("caption rows missing");
    expect(
      within(pendingRow).getByText(
        "admin:cinema.vocab.captionTrackStatus.pending",
      ),
    ).toBeInTheDocument();
    expect(
      within(erroredRow).getByText(
        "admin:cinema.vocab.captionTrackStatus.errored",
      ),
    ).toBeInTheDocument();
    expect(
      within(erroredRow).getByText(
        "Mux could not read the cue timings on line 14.",
      ),
    ).toBeInTheDocument();
  });
});
