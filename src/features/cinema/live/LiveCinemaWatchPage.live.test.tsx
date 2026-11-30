import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
import { Fragment, StrictMode } from "react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";
import type {
  CinemaPlaybackSession,
  CinemaTitleDetail,
} from "../api/cinema.types";
import type { CinemaPlayerProps } from "../player/cinemaPlayer.types";
import { findMoneyText } from "../testing/moneyText";

/** The live watch page and the legacy redirect through MSW, with the player stubbed. */

const playerRenders = vi.hoisted(() => [] as CinemaPlayerProps[]);

vi.mock("../player/CinemaPlayer", () => ({
  CinemaPlayer: (props: CinemaPlayerProps) => {
    playerRenders.push(props);
    return <div data-testid="player-stub">{props.session.hlsUrl}</div>;
  },
}));

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeEach(() => {
  playerRenders.length = 0;
});
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const TITLE_ID = "11111111-1111-4111-8111-111111111111";
const SLUG = "mar-de-dentro";
const REDIRECT_TITLE_ID = "0b6f1c2e-3d4a-4e5f-8a9b-1c2d3e4f5a6b";

function filmDetail(): CinemaTitleDetail {
  return {
    id: TITLE_ID,
    slug: SLUG,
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
    captionTracks: [],
    hasPhotosensitivityWarning: true,
    credits: [],
    contentNotes: [],
    collections: [],
    related: [],
  };
}

function playbackSession(sequence: number): CinemaPlaybackSession {
  return {
    hlsUrl: `https://stream.test/${sequence}.m3u8`,
    posterUrl: "https://image.test/poster.jpg",
    storyboardUrl: "https://image.test/storyboard.vtt",
    expiresAt: "2026-11-30T12:00:00.000Z",
    resumePositionSeconds: 0,
    durationSeconds: 5520,
    captionTracks: [],
    isPreview: false,
  };
}

const notFoundBody = {
  statusCode: 404,
  code: "cinema_title_not_found",
  message: "cinema_title_not_found",
};

interface PlaybackFailure {
  /** 1-based POST numbers that fail. */
  calls: number[];
  status: number;
  code: string;
}

interface ServeOptions {
  playbackFailure?: PlaybackFailure;
}

const muxOutage: PlaybackFailure = {
  calls: [1],
  status: 502,
  code: "cinema_mux_unavailable",
};

/** Serves detail, card, playback and progress; returns the request logs. */
function serveWatch({ playbackFailure }: ServeOptions = {}) {
  const playbackPosts: string[] = [];
  const progressBodies: unknown[] = [];
  server.use(
    http.get(`${API_V1}/cinema/titles/by-slug/:slug`, ({ params }) =>
      params.slug === SLUG
        ? HttpResponse.json(filmDetail())
        : HttpResponse.json(notFoundBody, { status: 404 }),
    ),
    http.get(`${API_V1}/cinema/titles/:id`, ({ params }) =>
      params.id === REDIRECT_TITLE_ID
        ? HttpResponse.json(filmDetail())
        : HttpResponse.json(notFoundBody, { status: 404 }),
    ),
    http.post(`${API_V1}/cinema/titles/:id/playback`, ({ params }) => {
      playbackPosts.push(String(params.id));
      if (playbackFailure?.calls.includes(playbackPosts.length)) {
        return HttpResponse.json(
          {
            statusCode: playbackFailure.status,
            code: playbackFailure.code,
            message: playbackFailure.code,
          },
          { status: playbackFailure.status },
        );
      }
      return HttpResponse.json(playbackSession(playbackPosts.length));
    }),
    http.put(`${API_V1}/cinema/titles/:id/progress`, async ({ request }) => {
      const body = (await request.json()) as { positionSeconds: number };
      progressBodies.push(body);
      return HttpResponse.json({
        positionSeconds: body.positionSeconds,
        viewCounted: false,
      });
    }),
  );
  return { playbackPosts, progressBodies };
}

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{location.pathname}</output>;
}

/** Renders under StrictMode by default, like `pnpm dev`; `isStrict: false`
 *  stands in for a production build, where effects run once. */
async function renderAt(path: string, { isStrict = true } = {}) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const { LiveCinemaWatchPage } = await import("./LiveCinemaWatchPage");
  const { LiveCinemaWatchRedirectPage } =
    await import("./LiveCinemaWatchRedirectPage");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const { I18nProvider } = await import("../../../app/providers/I18nProvider");
  const { awaitCatalog } = await import("../../../test/awaitCatalog");
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const ModeWrapper = isStrict ? StrictMode : Fragment;
  render(
    <ModeWrapper>
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={[path]}>
          <I18nProvider>
            <DemoModeProvider>
              <Routes>
                <Route
                  path="/cinema/films/:slug/watch"
                  element={<LiveCinemaWatchPage />}
                />
                <Route
                  path="/cinema/watch"
                  element={<LiveCinemaWatchRedirectPage />}
                />
                <Route path="/cinema/browse" element={<p>Browse landing</p>} />
              </Routes>
              <LocationProbe />
            </DemoModeProvider>
          </I18nProvider>
        </MemoryRouter>
      </QueryClientProvider>
    </ModeWrapper>,
  );
  await awaitCatalog("cinema");
}

function latestPlayerProps(): CinemaPlayerProps {
  const latest = playerRenders.at(-1);
  if (!latest) throw new Error("The player stub never rendered");
  return latest;
}

describe("LiveCinemaWatchPage (live mode via MSW)", () => {
  it("mints exactly one session under StrictMode and shows the player", async () => {
    const { playbackPosts } = serveWatch();
    await renderAt(`/cinema/films/${SLUG}/watch`);
    await screen.findByTestId("player-stub");
    expect(playbackPosts).toEqual([TITLE_ID]);
    expect(latestPlayerProps()).toMatchObject({
      title: "Mar de Dentro",
      hasPhotosensitivityWarning: true,
      isGatePassed: false,
      startPositionSeconds: undefined,
    });
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });

  it("mints exactly one session without StrictMode, as in production", async () => {
    const { playbackPosts } = serveWatch();
    await renderAt(`/cinema/films/${SLUG}/watch`, { isStrict: false });
    await screen.findByTestId("player-stub");
    expect(playbackPosts).toEqual([TITLE_ID]);
    expect(latestPlayerProps()).toMatchObject({
      session: { hlsUrl: "https://stream.test/1.m3u8" },
      isGatePassed: false,
    });
  });

  it("names a Mux outage under StrictMode after the simulated remount", async () => {
    const { playbackPosts } = serveWatch({ playbackFailure: muxOutage });
    await renderAt(`/cinema/films/${SLUG}/watch`);
    expect(
      await screen.findByText(/mux, our video service, did not answer/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /start the film again/i }),
    ).not.toHaveAttribute("aria-disabled");
    expect(playbackPosts).toHaveLength(1);
  });

  it("re-mints on session expiry and resumes past the gate at the position", async () => {
    const { playbackPosts } = serveWatch();
    await renderAt(`/cinema/films/${SLUG}/watch`);
    await screen.findByTestId("player-stub");
    act(() => latestPlayerProps().onSessionExpired(1834));
    await waitFor(() => expect(playbackPosts).toHaveLength(2));
    await waitFor(() =>
      expect(latestPlayerProps()).toMatchObject({
        session: { hlsUrl: "https://stream.test/2.m3u8" },
        startPositionSeconds: 1834,
        isGatePassed: true,
      }),
    );
  });

  it("sends one progress PUT when the clock reaches 20 seconds", async () => {
    const { progressBodies } = serveWatch();
    await renderAt(`/cinema/films/${SLUG}/watch`);
    await screen.findByTestId("player-stub");
    act(() => latestPlayerProps().onTimeUpdate?.(20));
    await waitFor(() =>
      expect(progressBodies).toEqual([{ positionSeconds: 20 }]),
    );
  });

  it("names a Mux outage and the retry mints again", async () => {
    const { playbackPosts } = serveWatch({ playbackFailure: muxOutage });
    const user = userEvent.setup();
    await renderAt(`/cinema/films/${SLUG}/watch`);
    expect(
      await screen.findByText(/mux, our video service, did not answer/i),
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: /start the film again/i }),
    );
    await waitFor(() => expect(playbackPosts).toHaveLength(2));
    expect(await screen.findByTestId("player-stub")).toBeInTheDocument();
  });

  it("names a film with no playable video and offers no retry", async () => {
    const { playbackPosts } = serveWatch({
      playbackFailure: {
        calls: [1],
        status: 409,
        code: "cinema_title_no_playable_asset",
      },
    });
    await renderAt(`/cinema/films/${SLUG}/watch`);
    expect(
      await screen.findByText(/this film has no playable video yet/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /start the film again/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("player-stub")).not.toBeInTheDocument();
    expect(playbackPosts).toHaveLength(1);
  });

  it("drops the expired player when the re-mint fails, leaving one retry", async () => {
    const { playbackPosts } = serveWatch({
      playbackFailure: { ...muxOutage, calls: [2] },
    });
    const user = userEvent.setup();
    await renderAt(`/cinema/films/${SLUG}/watch`);
    await screen.findByTestId("player-stub");
    act(() => latestPlayerProps().onSessionExpired(1834));
    expect(
      await screen.findByText(/mux, our video service, did not answer/i),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByTestId("player-stub")).not.toBeInTheDocument(),
    );
    expect(
      screen.getAllByRole("button", { name: /start the film again/i }),
    ).toHaveLength(1);
    await user.click(
      screen.getByRole("button", { name: /start the film again/i }),
    );
    await waitFor(() => expect(playbackPosts).toHaveLength(3));
    await waitFor(() =>
      expect(latestPlayerProps()).toMatchObject({
        session: { hlsUrl: "https://stream.test/3.m3u8" },
        startPositionSeconds: 1834,
        isGatePassed: true,
      }),
    );
  });

  it("shows the not-available copy for a 404 detail", async () => {
    const { playbackPosts } = serveWatch();
    await renderAt("/cinema/films/gone/watch");
    expect(
      await screen.findByText(/this film isn't available/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /browse the programme/i }),
    ).toHaveAttribute("href", "/cinema/browse");
    expect(screen.getByRole("link", { name: /browse films/i })).toHaveAttribute(
      "href",
      "/cinema/browse",
    );
    expect(playbackPosts).toEqual([]);
  });
});

describe("LiveCinemaWatchRedirectPage (live mode via MSW)", () => {
  it("replaces /cinema/watch?title=<uuid> with the slug watch page", async () => {
    serveWatch();
    await renderAt(`/cinema/watch?title=${REDIRECT_TITLE_ID}`);
    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent(
        `/cinema/films/${SLUG}/watch`,
      ),
    );
  });

  it("sends /cinema/watch with no title to browse", async () => {
    serveWatch();
    await renderAt("/cinema/watch");
    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent(
        "/cinema/browse",
      ),
    );
  });

  it("shows the not-available copy for an id the member cannot see", async () => {
    serveWatch();
    await renderAt("/cinema/watch?title=11111111-2222-4333-8444-555555555555");
    expect(
      await screen.findByText(/this film isn't available/i),
    ).toBeInTheDocument();
  });

  it("shows the not-available copy for a title that is not a uuid, without asking the API", async () => {
    serveWatch();
    await renderAt("/cinema/watch?title=gone");
    expect(
      await screen.findByText(/this film isn't available/i),
    ).toBeInTheDocument();
  });
});
