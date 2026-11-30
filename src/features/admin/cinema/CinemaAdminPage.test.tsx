import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { TestProviders } from "../../../test/TestProviders";
import type { AdminCinemaCounts } from "../../cinema/api/cinema.types";
import { resetCinemaAdminDemoStateForTests } from "./demo/cinemaAdminDemoStore";
import { CinemaAdminPage } from "./CinemaAdminPage";

// Copy keys read as themselves until the catalog task lands.
vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("../../../shared/components/layout/AdminShell", () => ({
  AdminShell: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

// The sibling tabs have their own tests; here each is a marker.
vi.mock("./curation/CinemaAdminCollections", () => ({
  CinemaAdminCollections: () => <p data-testid="collections-panel" />,
}));
vi.mock("./curation/CinemaAdminProgramme", () => ({
  CinemaAdminProgramme: () => <p data-testid="programme-panel" />,
}));
vi.mock("./queues/CinemaAdminOpenCalls", () => ({
  CinemaAdminOpenCalls: () => <p data-testid="open-calls-panel" />,
}));
vi.mock("./queues/CinemaAdminSubmissions", () => ({
  CinemaAdminSubmissions: () => <p data-testid="submissions-panel" />,
}));

const mocks = vi.hoisted(() => ({
  isModeratorTier: true,
  counts: null as AdminCinemaCounts | null,
  navigate: vi.fn<(path: string) => void>(),
}));

vi.mock("react-router-dom", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router-dom")>()),
  useNavigate: () => mocks.navigate,
}));

vi.mock("./hooks/useCinemaAdminViewer", () => ({
  useCinemaAdminViewer: () => ({
    isModeratorTier: mocks.isModeratorTier,
    isAdmin: mocks.isModeratorTier,
  }),
}));

vi.mock("./hooks/useCinemaAdminCounts", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("./hooks/useCinemaAdminCounts")>();
  return {
    ...original,
    useCinemaAdminCounts: () => {
      const result = original.useCinemaAdminCounts();
      return mocks.counts === null
        ? result
        : { ...result, data: mocks.counts, isError: false };
    },
  };
});

function renderPage(path = "/admin/cinema") {
  render(
    <TestProviders initialEntries={[path]}>
      <CinemaAdminPage />
    </TestProviders>,
  );
}

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
  mocks.isModeratorTier = true;
  mocks.counts = null;
  mocks.navigate.mockReset();
});

describe("Cinema console page (demo)", () => {
  it("opens on Films and switches tab through ?tab=", async () => {
    renderPage();
    expect(
      await screen.findByRole("tab", { name: /admin:cinema\.tabs\.films/ }),
    ).toHaveAttribute("aria-selected", "true");
    expect(screen.queryByTestId("programme-panel")).not.toBeInTheDocument();
  });

  it("reads the tab from the address", async () => {
    renderPage("/admin/cinema?tab=programme");
    expect(await screen.findByTestId("programme-panel")).toBeInTheDocument();
    expect(
      screen.getByRole("tab", { name: /admin:cinema\.tabs\.programme/ }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("reads Open calls from its hyphenated address", async () => {
    renderPage("/admin/cinema?tab=open-calls");
    expect(await screen.findByTestId("open-calls-panel")).toBeInTheDocument();
  });

  it("opens Films when the tab in the address is unknown", async () => {
    renderPage("/admin/cinema?tab=nonsense");
    expect(
      await screen.findByRole("tab", { name: /admin:cinema\.tabs\.films/ }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("switches tab on a click", async () => {
    renderPage();
    fireEvent.click(
      await screen.findByRole("tab", {
        name: /admin:cinema\.tabs\.collections/,
      }),
    );
    expect(await screen.findByTestId("collections-panel")).toBeInTheDocument();
  });

  it("hides Waiting from an editorial-only viewer", async () => {
    mocks.isModeratorTier = false;
    renderPage("/admin/cinema?tab=waiting");
    const tabs = await screen.findAllByRole("tab");
    expect(tabs).toHaveLength(5);
    expect(
      screen.queryByRole("tab", { name: /admin:cinema\.tabs\.waiting/ }),
    ).not.toBeInTheDocument();
    // A hidden tab in the address reads as Films.
    expect(
      screen.getByRole("tab", { name: /admin:cinema\.tabs\.films/ }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("shows the received count on Submissions and the waiting count on Waiting", async () => {
    mocks.counts = { submissionsReceived: 3, accessRequests: 34 };
    renderPage();
    const submissionsTab = await screen.findByRole("tab", {
      name: /admin:cinema\.tabs\.submissions/,
    });
    await waitFor(() => expect(submissionsTab.textContent).toContain("3"));
    const waitingTab = screen.getByRole("tab", {
      name: /admin:cinema\.tabs\.waiting/,
    });
    expect(waitingTab.textContent).toContain("34");
  });

  it("filters films by state and opens the editor from a row", async () => {
    renderPage();
    fireEvent.click(
      await screen.findByRole("button", {
        name: "admin:cinema.vocab.filter.published",
      }),
    );
    const list = await screen.findByRole("list", {
      name: "admin:cinema.tabs.films",
    });
    await waitFor(() => {
      const rows = within(list).getAllByRole("listitem");
      expect(rows).toHaveLength(3);
      rows.forEach((row) =>
        expect(row).toHaveTextContent("admin:cinema.titleState.published"),
      );
    });
    expect(
      within(list).getByRole("link", { name: "A Quiet Kind of Thunder" }),
    ).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/admin\/cinema\/films\/.+/),
    );
  });

  it("adds a film and lands on its editor", async () => {
    renderPage();
    fireEvent.click(
      await screen.findByRole("button", {
        name: /admin:cinema\.films\.addCta/,
      }),
    );
    const dialog = await screen.findByRole("dialog");
    // An empty title is refused inline.
    fireEvent.click(
      within(dialog).getByRole("button", {
        name: "admin:cinema.newFilm.createCta",
      }),
    );
    expect(
      await within(dialog).findByText("admin:cinema.newFilm.titleRequired"),
    ).toBeInTheDocument();
    expect(mocks.navigate).not.toHaveBeenCalled();
    fireEvent.change(within(dialog).getByRole("textbox"), {
      target: { value: "Tidewater" },
    });
    fireEvent.click(
      within(dialog).getByRole("button", {
        name: "admin:cinema.newFilm.createCta",
      }),
    );
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledTimes(1));
    expect(mocks.navigate.mock.calls[0]?.[0]).toMatch(
      /^\/admin\/cinema\/films\/.+/,
    );
  });
});
