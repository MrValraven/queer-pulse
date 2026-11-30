import { render, screen, within } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import type { CinemaOpenCall } from "../api/cinema.types";
import { DEMO_CINEMA_OPEN_CALLS } from "../api/cinemaDemo.data";
import { findMoneyText } from "../testing/moneyText";

const callsState = vi.hoisted(() => ({ calls: [] as unknown }));

vi.mock("../api/useCinemaOpenCalls", () => ({
  useCinemaOpenCalls: () => ({
    data: callsState.calls,
    error: null,
    isPending: false,
    isError: false,
    isRefetching: false,
    refetch: vi.fn(),
  }),
}));

// The shell chrome belongs to its own tests; the money check below is about
// the open calls page itself.
vi.mock("../CinemaShell", () => ({
  CinemaShell: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const { LiveCinemaOpenCallsPage } = await import("./LiveCinemaOpenCallsPage");

const OPEN_CALL = DEMO_CINEMA_OPEN_CALLS.find(
  (call) => call.isOpen,
) as CinemaOpenCall;
const CLOSED_CALL = DEMO_CINEMA_OPEN_CALLS.find(
  (call) => !call.isOpen,
) as CinemaOpenCall;

async function renderPage(calls: CinemaOpenCall[]) {
  callsState.calls = calls;
  render(
    <TestProviders initialEntries={["/cinema/open-calls"]}>
      <Routes>
        <Route
          path="/cinema/open-calls"
          element={<LiveCinemaOpenCallsPage />}
        />
      </Routes>
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

function cardOf(title: string): HTMLElement {
  const card = screen.getByRole("heading", { name: title }).closest("article");
  if (!card) throw new Error(`No card for ${title}`);
  return card;
}

describe("LiveCinemaOpenCallsPage", () => {
  it("links Apply on an open call to the submit wizard with the call chosen", async () => {
    await renderPage([OPEN_CALL, CLOSED_CALL]);
    const apply = within(cardOf(OPEN_CALL.title)).getByRole("link", {
      name: "Apply now",
    });
    expect(apply.getAttribute("href")).toBe(
      `/cinema/submit?call=${OPEN_CALL.slug}`,
    );
  });

  it("shows the closed label and no Apply on a closed call", async () => {
    await renderPage([OPEN_CALL, CLOSED_CALL]);
    const closedCard = cardOf(CLOSED_CALL.title);
    expect(
      within(closedCard).queryByRole("link", { name: /apply/i }),
    ).toBeNull();
    expect(within(closedCard).getAllByText("Closed").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Apply now" })).toHaveLength(1);
  });

  it("shows an empty state with a general submit link when no call is open", async () => {
    await renderPage([CLOSED_CALL]);
    expect(screen.getByText("No calls are open right now")).toBeTruthy();
    const submit = screen
      .getAllByRole("link", { name: "Submit a film" })
      .map((link) => link.getAttribute("href"));
    expect(submit).toContain("/cinema/submit");
    expect(screen.getByText("Closed calls")).toBeTruthy();
  });

  it("renders no money text", async () => {
    await renderPage([OPEN_CALL, CLOSED_CALL]);
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });
});
