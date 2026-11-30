import { render, screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { CinemaAccessErrorPage } from "./CinemaAccessErrorPage";
import { cinemaRoutes } from "./routes";

// Each lazy page renders its own export name, so the test reads which page
// a URL resolved to without loading any page chunk.
vi.mock("../../app/routeHelpers", () => ({
  lazyNamed: (_loader: unknown, exportName: string) =>
    function LazyStub() {
      return <p>{exportName}</p>;
    },
}));

// The ungranted branch and the access error page read the access hook
// themselves, to tell a failed read apart from a real denial.
const access = vi.hoisted(() => ({ isReadFailed: false }));
vi.mock("./api/useCinemaAccess", () => ({
  useCinemaAccess: () => ({
    status: "denied",
    hasAccess: false,
    isPending: false,
    isReadFailed: access.isReadFailed,
    readError: access.isReadFailed ? new TypeError("Failed to fetch") : null,
    canManage: false,
  }),
  useCinemaAccessRetry: () => ({ retry: vi.fn(), isRetrying: false }),
}));

beforeEach(() => {
  access.isReadFailed = false;
});

const APP_NOT_FOUND = "AppNotFoundPage";

// TestProviders mounts the MemoryRouter. The catch-all stands in for the
// app's NotFoundPage, registered after every feature's routes.
function renderAt(path: string, options: Parameters<typeof cinemaRoutes>[0]) {
  return render(
    <TestProviders initialEntries={[path]}>
      <Routes>
        {cinemaRoutes(options)}
        <Route path="*" element={<p>{APP_NOT_FOUND}</p>} />
      </Routes>
    </TestProviders>,
  );
}

const demo = {
  demoMode: true,
  hasCinemaAccess: true,
  isCinemaAccessPending: false,
};
const pending = {
  demoMode: false,
  hasCinemaAccess: false,
  isCinemaAccessPending: true,
};
const ungranted = {
  demoMode: false,
  hasCinemaAccess: false,
  isCinemaAccessPending: false,
};
const granted = {
  demoMode: false,
  hasCinemaAccess: true,
  isCinemaAccessPending: false,
};

describe("cinemaRoutes", () => {
  it("keeps the demo showcase pages in demo mode", () => {
    renderAt("/cinema/membership", demo);
    expect(screen.getByText("CinemaMembershipPage")).toBeInTheDocument();
  });

  it("opens a film by slug in demo on the demo film page", () => {
    renderAt("/cinema/films/any", demo);
    expect(screen.getByText("FilmPage")).toBeInTheDocument();
  });

  it("holds every Cinema path on the gate skeleton while the grant is read", async () => {
    renderAt("/cinema/browse", pending);
    // The toast region is a second role="status", so the loader is found by
    // its caption; findBy waits for the lazily loaded cinema namespace.
    const caption = await screen.findByText(
      /cinema:access\.gate\.loadingLabel|checking your cinema access/i,
    );
    expect(caption.closest('[role="status"]')).not.toBeNull();
    expect(screen.queryByText("CinemaComingSoon")).not.toBeInTheDocument();
    expect(screen.queryByText("LiveCinemaBrowsePage")).not.toBeInTheDocument();
  });

  it("shows the teaser to a live member without a grant", () => {
    renderAt("/cinema/browse", ungranted);
    expect(screen.getByText("CinemaComingSoon")).toBeInTheDocument();
  });

  it("shows the access error page when the access read failed", () => {
    access.isReadFailed = true;
    renderAt("/cinema/browse", ungranted);
    expect(screen.getByText("CinemaAccessErrorPage")).toBeInTheDocument();
    expect(screen.queryByText("CinemaComingSoon")).not.toBeInTheDocument();
  });

  it("names the failed read on the access error page with Retry", async () => {
    access.isReadFailed = true;
    render(
      <TestProviders initialEntries={["/cinema/browse"]}>
        <CinemaAccessErrorPage />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /cinema:access\.error\.heading|could not check your cinema access/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /cinema:access\.error\.retryCta|check cinema access again/i,
      }),
    ).toBeInTheDocument();
  });

  it("lets a credit owner without a grant reach My credits", () => {
    renderAt("/cinema/credits", ungranted);
    expect(screen.getByText("LiveCinemaMyCreditsPage")).toBeInTheDocument();
  });

  it.each([
    ["/cinema", "LiveCinemaHomePage"],
    ["/cinema/films/salt-water/watch", "LiveCinemaWatchPage"],
    ["/cinema/filmmakers/mar", "LiveCinemaFilmmakerPage"],
  ])("routes a granted member to the live pages (%s)", (path, page) => {
    renderAt(path, granted);
    expect(screen.getByText(page)).toBeInTheDocument();
  });

  it("sends the old /film singleton to browse in live", () => {
    renderAt("/film", granted);
    expect(screen.getByText("LiveCinemaBrowsePage")).toBeInTheDocument();
  });

  it("leaves an unknown Cinema path to the app 404", () => {
    renderAt("/cinema/nope", granted);
    expect(screen.getByText(APP_NOT_FOUND)).toBeInTheDocument();
    expect(screen.queryByText(/^LiveCinema/)).not.toBeInTheDocument();
    expect(screen.queryByText("CinemaComingSoon")).not.toBeInTheDocument();
  });
});
