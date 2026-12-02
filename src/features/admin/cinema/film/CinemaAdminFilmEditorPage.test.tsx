import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { StrictMode, type ReactNode } from "react";
import { Route, Routes } from "react-router-dom";
import { MotionProvider } from "../../../../app/providers/MotionProvider";
import { TestProviders } from "../../../../test/TestProviders";
import {
  getCinemaAdminDemoState,
  resetCinemaAdminDemoStateForTests,
} from "../demo/cinemaAdminDemoStore";
import { CinemaAdminFilmEditorPage } from "./CinemaAdminFilmEditorPage";
import { CinemaAdminPreviewDialog } from "./CinemaAdminPreviewDialog";

// Copy keys read as themselves until the catalog task lands.
vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("../../../../shared/components/layout/AdminShell", () => ({
  AdminShell: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

// The credits, notes, captions and video panels have their own tests.
vi.mock("./CinemaAdminFilmCredits", () => ({
  CinemaAdminFilmCredits: () => <p data-testid="credits-panel" />,
}));
vi.mock("./CinemaAdminContentNotes", () => ({
  CinemaAdminContentNotes: () => <p data-testid="notes-panel" />,
}));
vi.mock("./CinemaAdminCaptionTracks", () => ({
  CinemaAdminCaptionTracks: () => <p data-testid="captions-panel" />,
}));
vi.mock("./CinemaAdminVideoUpload", () => ({
  CinemaAdminVideoUpload: () => <p data-testid="video-panel" />,
}));

const viewer = vi.hoisted(() => ({ isAdmin: true }));

// A live moderator reads isAdmin false; demo reads true for everyone.
vi.mock("../hooks/useCinemaAdminViewer", () => ({
  useCinemaAdminViewer: () => ({
    isModeratorTier: true,
    isAdmin: viewer.isAdmin,
  }),
}));

const SALT_ROAD = "demo-title-salt-road-letters";
const NIGHT_BUS = "demo-title-night-bus-to-faro";
const GLASS_ORCHARD = "demo-title-the-glass-orchard";
const THUNDER = "demo-title-a-quiet-kind-of-thunder";

function demoTitle(titleId: string) {
  const title = getCinemaAdminDemoState().titles.find(
    (entry) => entry.id === titleId,
  );
  if (!title) throw new Error(`No demo title ${titleId}`);
  return title;
}

async function renderEditor(titleId: string) {
  render(
    <TestProviders initialEntries={[`/admin/cinema/films/${titleId}`]}>
      <MotionProvider>
        <Routes>
          <Route
            path="/admin/cinema/films/:id"
            element={<CinemaAdminFilmEditorPage />}
          />
        </Routes>
      </MotionProvider>
    </TestProviders>,
  );
  await screen.findByRole("heading", {
    level: 1,
    name: demoTitle(titleId).title,
  });
}

function button(name: string) {
  return screen.queryByRole("button", { name });
}

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
  viewer.isAdmin = true;
});

describe("Cinema film editor (demo)", () => {
  it("shows Publish blocked by a missing format", async () => {
    // The draft never given a format, with its video ready.
    demoTitle(SALT_ROAD).status = "ready";
    await renderEditor(SALT_ROAD);
    expect(
      await screen.findByText("cinema:errors.publishMissingFormat"),
    ).toBeInTheDocument();
    expect(button("admin:cinema.status.publishCta")).toBeDisabled();
  });

  it("takes a film down with a reason and shows the removed line", async () => {
    await renderEditor(NIGHT_BUS);
    fireEvent.click(button("admin:cinema.status.takeDownCta")!);
    const dialog = await screen.findByRole("dialog");
    const confirm = within(dialog).getByRole("button", {
      name: "admin:cinema.takedown.confirm",
    });
    expect(confirm).toBeDisabled();
    fireEvent.change(within(dialog).getByRole("combobox"), {
      target: { value: "rights_claim" },
    });
    fireEvent.change(within(dialog).getByRole("textbox"), {
      target: { value: "Archive owner asked us to pause" },
    });
    fireEvent.click(confirm);
    expect(
      await screen.findByText("admin:cinema.status.removedLine"),
    ).toBeInTheDocument();
    expect(demoTitle(NIGHT_BUS).removedReasonCode).toBe("rights_claim");
    expect(demoTitle(NIGHT_BUS).removedNote).toBe(
      "Archive owner asked us to pause",
    );
    await waitFor(() =>
      expect(button("admin:cinema.status.restoreCta")).toBeInTheDocument(),
    );
  });

  it("offers no filmmaker withdrawal among the takedown reasons", async () => {
    await renderEditor(NIGHT_BUS);
    fireEvent.click(button("admin:cinema.status.takeDownCta")!);
    const dialog = await screen.findByRole("dialog");
    const values = within(dialog)
      .getAllByRole("option")
      .map((option) => option.getAttribute("value"));
    expect(values).not.toContain("filmmaker_withdrawn");
    expect(values).toContain("staff_decision");
  });

  it("closes Restore for a filmmaker's withdrawal and says why", async () => {
    await renderEditor(GLASS_ORCHARD);
    expect(
      await screen.findByText("admin:cinema.status.withdrawnNote"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("admin:cinema.status.removedLineNoStaff"),
    ).toBeInTheDocument();
    expect(button("admin:cinema.status.restoreCta")).toBeNull();
    expect(button("admin:cinema.status.takeDownCta")).toBeNull();
  });

  it("shows Delete to an admin only", async () => {
    viewer.isAdmin = false;
    await renderEditor(NIGHT_BUS);
    expect(button("admin:cinema.status.takeDownCta")).toBeInTheDocument();
    expect(button("admin:cinema.status.deleteCta")).toBeNull();
  });

  it("moves focus to the first wrong field when Save is pressed", async () => {
    await renderEditor(NIGHT_BUS);
    const titleInput = screen.getByLabelText(/^admin:cinema\.metadata\.title/);
    fireEvent.change(titleInput, { target: { value: "  " } });
    const save = screen.getByRole("button", {
      name: "admin:cinema.metadata.saveCta",
    });
    expect(save).toBeEnabled();
    fireEvent.click(save);
    await waitFor(() => expect(titleInput).toHaveFocus());
    expect(demoTitle(NIGHT_BUS).title).toBe("Night Bus to Faro");
  });

  it("opens the preview in still mode in demo", async () => {
    await renderEditor(THUNDER);
    fireEvent.click(button("admin:cinema.status.previewCta")!);
    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByText("admin:cinema.preview.note"),
    ).toBeInTheDocument();
    const posterUrl = demoTitle(THUNDER).coverImageUrl;
    await waitFor(() =>
      expect(
        dialog.querySelector(`img[src="${posterUrl ?? ""}"]`),
      ).not.toBeNull(),
    );
    expect(dialog.querySelector("video")).toBeNull();
  });

  it("leaves the preview skeleton under StrictMode's double mount", async () => {
    render(
      <StrictMode>
        <TestProviders>
          <MotionProvider>
            <CinemaAdminPreviewDialog
              title={demoTitle(THUNDER)}
              onClose={() => undefined}
            />
          </MotionProvider>
        </TestProviders>
      </StrictMode>,
    );
    const dialog = await screen.findByRole("dialog");
    const posterUrl = demoTitle(THUNDER).coverImageUrl;
    await waitFor(() =>
      expect(
        dialog.querySelector(`img[src="${posterUrl ?? ""}"]`),
      ).not.toBeNull(),
    );
  });
});
