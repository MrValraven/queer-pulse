import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import type { ReactNode } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";
import type {
  SavedContextValue,
  SavedItem,
} from "../../../app/providers/useSaved";
import type { CinemaTitleDetail } from "../api/cinema.types";
import { findMoneyText } from "../testing/moneyText";

/** The live film page through MSW: owner actions, report, save, 404. */

// The page frame needs the shell providers, which this test leaves out.
vi.mock("../../../shared/components/layout", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  PageShell: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const TITLE_ID = "11111111-1111-4111-8111-111111111111";

const OWN_PERSONA = {
  id: "p-rita",
  handle: "rita-sa",
  name: "Rita Sá",
  kind: "filmmaker",
  avatarUrl: null,
};

function filmDetail(
  overrides: Partial<CinemaTitleDetail> = {},
): CinemaTitleDetail {
  return {
    id: TITLE_ID,
    slug: "mar-de-dentro",
    kind: "film",
    title: "Mar de Dentro",
    format: "documentary",
    year: 2025,
    countries: ["PT"],
    durationSeconds: 5520,
    coverImageUrl: null,
    directors: [{ name: "Mara Dias", persona: null }],
    captionLanguages: ["en"],
    moods: [],
    publishedAt: "2026-11-01T10:00:00.000Z",
    myProgress: null,
    description: "A winter on the Cascais coast.",
    directorStatement: null,
    spokenLanguages: ["pt"],
    captionTracks: [
      { id: "tr1", language: "en", label: "English", isClosedCaptions: true },
    ],
    hasPhotosensitivityWarning: false,
    credits: [
      {
        id: "credit-mara",
        role: "director",
        displayName: "Mara Dias",
        persona: null,
        position: 0,
        isMine: false,
        myIdentityTags: null,
      },
      {
        id: "credit-rita",
        role: "editor",
        displayName: "Rita Sá",
        persona: OWN_PERSONA,
        position: 1,
        isMine: true,
        myIdentityTags: [],
      },
    ],
    contentNotes: [],
    collections: [],
    related: [],
    ...overrides,
  };
}

function serveFilm(getDetail: () => CinemaTitleDetail) {
  server.use(
    http.get(`${API_V1}/cinema/titles/by-slug/:slug`, () =>
      HttpResponse.json(getDetail()),
    ),
  );
}

async function renderFilmPage(slug = "mar-de-dentro") {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const { LiveCinemaFilmPage } = await import("./LiveCinemaFilmPage");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const { I18nProvider } = await import("../../../app/providers/I18nProvider");
  const { ToastProvider } =
    await import("../../../shared/components/feedback/ToastProvider");
  const { SavedContext } = await import("../../../app/providers/useSaved");
  const { awaitCatalog } = await import("../../../test/awaitCatalog");

  const savedItems: SavedItem[] = [];
  const savedValue: SavedContextValue = {
    items: savedItems,
    isSaved: (id) => savedItems.some((item) => item.id === id),
    toggleSave: (item) => {
      savedItems.push(item);
      return true;
    },
    save: (item) => void savedItems.push(item),
    unsave: () => {},
    byKind: () => [],
    remember: () => {},
    readSaveScope: () => 0,
  };
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[`/cinema/films/${slug}`]}>
        <I18nProvider>
          <DemoModeProvider>
            <ToastProvider>
              <SavedContext.Provider value={savedValue}>
                <Routes>
                  <Route
                    path="/cinema/films/:slug"
                    element={<LiveCinemaFilmPage />}
                  />
                </Routes>
              </SavedContext.Provider>
            </ToastProvider>
          </DemoModeProvider>
        </I18nProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  await awaitCatalog("cinema");
  return { savedItems };
}

describe("LiveCinemaFilmPage (live mode via MSW)", () => {
  it("shows the owner actions on the isMine credit only", async () => {
    serveFilm(() => filmDetail());
    await renderFilmPage();
    await screen.findByRole("heading", { level: 1, name: /Mar de Dentro/ });
    expect(
      screen.getAllByRole("button", { name: /set your identity tags/i }),
    ).toHaveLength(1);
    expect(
      screen.getAllByRole("button", { name: /remove my credit/i }),
    ).toHaveLength(1);
  });

  it("removes my credit with one DELETE and the row leaves after the refetch", async () => {
    let currentDetail = filmDetail();
    const deletedIds: string[] = [];
    serveFilm(() => currentDetail);
    server.use(
      http.delete(`${API_V1}/cinema/credits/:id`, ({ params }) => {
        deletedIds.push(String(params.id));
        currentDetail = filmDetail({
          credits: currentDetail.credits.filter(
            (credit) => credit.id !== params.id,
          ),
        });
        return new HttpResponse(null, { status: 204 });
      }),
    );
    const user = userEvent.setup();
    await renderFilmPage();
    await user.click(
      await screen.findByRole("button", { name: /remove my credit/i }),
    );
    const dialog = await screen.findByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: /remove my credit/i }),
    );
    await waitFor(() => expect(deletedIds).toEqual(["credit-rita"]));
    await waitFor(() =>
      expect(screen.queryByText("Rita Sá")).not.toBeInTheDocument(),
    );
  });

  it("opens Report film and files subjectType cinema_title with the title id", async () => {
    serveFilm(() => filmDetail());
    let reportBody: Record<string, unknown> | null = null;
    server.use(
      http.get(`${API_V1}/reports/reasons`, () =>
        HttpResponse.json({ statusCode: 500 }, { status: 500 }),
      ),
      http.post(`${API_V1}/reports`, async ({ request }) => {
        reportBody = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({
          id: "report-1",
          ...reportBody,
          status: "open",
          createdAt: "2026-11-30T10:00:00.000Z",
        });
      }),
    );
    const user = userEvent.setup();
    await renderFilmPage();
    await user.click(
      await screen.findByRole("button", { name: /report film/i }),
    );
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getAllByRole("radio")[0]!);
    await user.type(
      within(dialog).getByRole("textbox"),
      "This film shows my face without my consent",
    );
    await user.click(
      within(dialog).getByRole("button", { name: /submit report/i }),
    );
    await waitFor(() => expect(reportBody).not.toBeNull());
    expect(reportBody).toMatchObject({
      subjectType: "cinema_title",
      subjectId: TITLE_ID,
    });
  });

  it("saves the film as film:<id> with the slug href", async () => {
    serveFilm(() => filmDetail());
    const user = userEvent.setup();
    const { savedItems } = await renderFilmPage();
    await user.click(
      await screen.findByRole("button", { name: /add to watchlist/i }),
    );
    expect(savedItems).toHaveLength(1);
    expect(savedItems[0]).toMatchObject({
      id: `film:${TITLE_ID}`,
      href: "/cinema/films/mar-de-dentro",
    });
  });

  it("renders the not-available copy for a 404 with no retry button", async () => {
    server.use(
      http.get(`${API_V1}/cinema/titles/by-slug/:slug`, () =>
        HttpResponse.json(
          {
            statusCode: 404,
            code: "cinema_title_not_found",
            message: "cinema_title_not_found",
          },
          { status: 404 },
        ),
      ),
    );
    await renderFilmPage("gone");
    expect(
      await screen.findByText(/this film isn't available/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /browse the programme/i }),
    ).toHaveAttribute("href", "/cinema/browse");
    expect(
      screen.queryByRole("button", { name: /try again/i }),
    ).not.toBeInTheDocument();
  });

  it("renders no money text and no audio-description fact", async () => {
    serveFilm(() => filmDetail({ hasPhotosensitivityWarning: true }));
    await renderFilmPage();
    await screen.findByRole("heading", { level: 1, name: /Mar de Dentro/ });
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
    expect(screen.queryByText(/audio description/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/sign language/i)).not.toBeInTheDocument();
    expect(screen.getByText(/flashing lights/i)).toBeInTheDocument();
  });
});
