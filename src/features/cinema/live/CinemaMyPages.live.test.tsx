import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaMyCredit,
  type CinemaSubmissionMine,
} from "../api/cinema.types";
import { findMoneyText } from "../testing/moneyText";

/** My submissions and My credits in live mode through MSW. */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const accessState = vi.hoisted(() => ({ hasAccess: true, isPending: false }));

vi.mock("../api/useCinemaAccess", () => ({
  useCinemaAccess: () => ({
    status: accessState.hasAccess ? "granted" : "none",
    hasAccess: accessState.hasAccess,
    isPending: accessState.isPending,
    isReadFailed: false,
    readError: null,
    canManage: false,
  }),
}));

// The Cinema shell and the app page shell have their own tests; here they only
// tell the two frames apart.
vi.mock("../CinemaShell", () => ({
  CinemaShell: ({ children }: { children: ReactNode }) => (
    <div data-testid="cinema-shell">{children}</div>
  ),
}));
vi.mock("../../../shared/components/layout/PageShell", () => ({
  PageShell: ({ children }: { children: ReactNode }) => (
    <div data-testid="page-shell">{children}</div>
  ),
}));

beforeEach(() => {
  accessState.hasAccess = true;
  accessState.isPending = false;
});

function submission(
  overrides: Partial<CinemaSubmissionMine> = {},
): CinemaSubmissionMine {
  return {
    id: "s-accepted",
    status: "accepted",
    title: "Mar de Dentro",
    format: "documentary",
    posterUrl: null,
    openCall: null,
    persona: null,
    createdAt: "2026-11-01T10:00:00.000Z",
    decidedAt: "2026-11-10T10:00:00.000Z",
    decisionNote: null,
    video: NO_CINEMA_SUBMISSION_VIDEO,
    hasScreenerLink: true,
    ...overrides,
  };
}

function credit(overrides: Partial<CinemaMyCredit> = {}): CinemaMyCredit {
  return {
    id: "c1",
    role: "director",
    displayName: "Rita Sá",
    persona: {
      id: "p1",
      handle: "rita-sa",
      name: "Rita Sá",
      kind: "filmmaker",
      avatarUrl: null,
    },
    identityTags: [],
    title: {
      id: "t1",
      slug: "mar-de-dentro",
      title: "Mar de Dentro",
      isVisible: true,
    },
    ...overrides,
  };
}

async function renderLive(
  pickPage: (pages: {
    LiveCinemaMySubmissionsPage: () => ReactNode;
    LiveCinemaMyCreditsPage: () => ReactNode;
  }) => ReactNode,
) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const submissionsModule = await import("./LiveCinemaMySubmissionsPage");
  const creditsModule = await import("./LiveCinemaMyCreditsPage");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const { I18nProvider } = await import("../../../app/providers/I18nProvider");
  const { ToastProvider } =
    await import("../../../shared/components/feedback/ToastProvider");
  const { awaitCatalog } = await import("../../../test/awaitCatalog");
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <I18nProvider>
        <DemoModeProvider>
          <ToastProvider>
            <MemoryRouter>
              {pickPage({
                LiveCinemaMySubmissionsPage:
                  submissionsModule.LiveCinemaMySubmissionsPage,
                LiveCinemaMyCreditsPage: creditsModule.LiveCinemaMyCreditsPage,
              })}
            </MemoryRouter>
          </ToastProvider>
        </DemoModeProvider>
      </I18nProvider>
    </QueryClientProvider>,
  );
  await awaitCatalog("cinema");
}

function serveSubmissions(rows: CinemaSubmissionMine[]) {
  server.use(
    http.get(`${API_V1}/cinema/submissions/mine`, () =>
      HttpResponse.json(rows),
    ),
  );
}

function serveCredits(rows: CinemaMyCredit[]) {
  server.use(
    http.get(`${API_V1}/cinema/credits/mine`, () => HttpResponse.json(rows)),
  );
}

describe("LiveCinemaMySubmissionsPage", () => {
  it("warns that an accepted film comes down and sends one withdraw POST on confirm", async () => {
    const withdrawnPaths: string[] = [];
    serveSubmissions([submission()]);
    server.use(
      http.post(`${API_V1}/cinema/submissions/:id/withdraw`, ({ request }) => {
        withdrawnPaths.push(new URL(request.url).pathname);
        return HttpResponse.json(submission({ status: "withdrawn" }));
      }),
    );
    const user = userEvent.setup();
    await renderLive(({ LiveCinemaMySubmissionsPage }) => (
      <LiveCinemaMySubmissionsPage />
    ));

    await user.click(
      await screen.findByRole("button", { name: "Withdraw submission" }),
    );
    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByText(/comes down from Cinema at once/i),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: "Withdraw submission" }),
    );
    await waitFor(() => expect(withdrawnPaths).toHaveLength(1));
    expect(withdrawnPaths[0]).toMatch(
      /\/cinema\/submissions\/s-accepted\/withdraw$/,
    );
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("shows a declined row's decision note and no withdraw button", async () => {
    serveSubmissions([
      submission({
        id: "s-declined",
        status: "declined",
        title: "Quarto 12",
        decisionNote: "We could not place the film in this season.",
      }),
    ]);
    await renderLive(({ LiveCinemaMySubmissionsPage }) => (
      <LiveCinemaMySubmissionsPage />
    ));

    expect(await screen.findByText("A note from our team")).toBeInTheDocument();
    expect(
      screen.getByText("We could not place the film in this season."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Withdraw submission" }),
    ).toBeNull();
  });

  it("names the cause and keeps the dialog open when the withdraw fails", async () => {
    serveSubmissions([submission({ status: "received", decidedAt: null })]);
    server.use(
      http.post(`${API_V1}/cinema/submissions/:id/withdraw`, () =>
        HttpResponse.json(
          {
            statusCode: 409,
            code: "cinema_submission_not_withdrawable",
            message: "cinema_submission_not_withdrawable",
          },
          { status: 409 },
        ),
      ),
    );
    const user = userEvent.setup();
    await renderLive(({ LiveCinemaMySubmissionsPage }) => (
      <LiveCinemaMySubmissionsPage />
    ));

    await user.click(
      await screen.findByRole("button", { name: "Withdraw submission" }),
    );
    const dialog = await screen.findByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: "Withdraw submission" }),
    );
    expect(await within(dialog).findByRole("alert")).toHaveTextContent(/.+/);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders no money text", async () => {
    serveSubmissions([
      submission(),
      submission({ id: "s2", status: "declined" }),
    ]);
    await renderLive(({ LiveCinemaMySubmissionsPage }) => (
      <LiveCinemaMySubmissionsPage />
    ));
    await screen.findAllByText("Mar de Dentro");
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });
});

describe("LiveCinemaMyCreditsPage", () => {
  it("renders inside the page shell with no film link for a member without access", async () => {
    accessState.hasAccess = false;
    serveCredits([credit()]);
    await renderLive(({ LiveCinemaMyCreditsPage }) => (
      <LiveCinemaMyCreditsPage />
    ));

    const shell = await screen.findByTestId("page-shell");
    expect(screen.queryByTestId("cinema-shell")).toBeNull();
    expect(within(shell).getByText("Mar de Dentro")).toBeInTheDocument();
    const filmLinks = within(shell)
      .queryAllByRole("link")
      .filter((link) =>
        (link.getAttribute("href") ?? "").startsWith("/cinema/films/"),
      );
    expect(filmLinks).toHaveLength(0);
  });

  it("renders neither shell while the access read is pending", async () => {
    accessState.hasAccess = false;
    accessState.isPending = true;
    serveCredits([credit()]);
    await renderLive(({ LiveCinemaMyCreditsPage }) => (
      <LiveCinemaMyCreditsPage />
    ));

    expect(screen.queryByTestId("page-shell")).toBeNull();
    expect(screen.queryByTestId("cinema-shell")).toBeNull();
    expect(screen.queryByText("Mar de Dentro")).toBeNull();
  });

  it("shows a filmmaker persona as plain text without access", async () => {
    accessState.hasAccess = false;
    serveCredits([credit()]);
    await renderLive(({ LiveCinemaMyCreditsPage }) => (
      <LiveCinemaMyCreditsPage />
    ));

    await screen.findByTestId("page-shell");
    expect(
      screen
        .queryAllByRole("link")
        .filter((link) =>
          (link.getAttribute("href") ?? "").includes("/filmmakers"),
        ),
    ).toHaveLength(0);
  });

  it("links the film inside the Cinema shell for a member with access", async () => {
    serveCredits([credit()]);
    await renderLive(({ LiveCinemaMyCreditsPage }) => (
      <LiveCinemaMyCreditsPage />
    ));

    const shell = await screen.findByTestId("cinema-shell");
    const filmLink = await within(shell).findByRole("link", {
      name: "Mar de Dentro",
    });
    expect(filmLink.getAttribute("href")).toBe("/cinema/films/mar-de-dentro");
  });

  it("builds no persona link from an empty handle", async () => {
    serveCredits([
      credit({
        persona: {
          id: "p2",
          handle: "",
          name: "Rita Sá",
          kind: "filmmaker",
          avatarUrl: null,
        },
      }),
    ]);
    await renderLive(({ LiveCinemaMyCreditsPage }) => (
      <LiveCinemaMyCreditsPage />
    ));

    await screen.findByTestId("cinema-shell");
    await screen.findByText("Rita Sá");
    const personaLinks = screen
      .queryAllByRole("link")
      .filter((link) =>
        (link.getAttribute("href") ?? "").includes("/filmmakers"),
      );
    expect(personaLinks).toHaveLength(0);
  });

  it("opens the identity tags dialog and shows no money text", async () => {
    serveCredits([credit({ identityTags: ["queer"] })]);
    const user = userEvent.setup();
    await renderLive(({ LiveCinemaMyCreditsPage }) => (
      <LiveCinemaMyCreditsPage />
    ));

    await user.click(
      await screen.findByRole("button", { name: "Set your identity tags" }),
    );
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });
});
