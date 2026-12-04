import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { useProgressReporter } from "../useWatchProgress";
import {
  createCinemaPlaybackSession,
  getCinemaCollection,
  getCinemaCollections,
  getCinemaCurator,
  getCinemaFacets,
  getCinemaFilmmaker,
  getCinemaHome,
  getCinemaMadeHere,
  getCinemaOpenCall,
  getCinemaOpenCalls,
  getCinemaPersonaFilms,
  getCinemaTitleById,
  getCinemaTitleBySlug,
  getCinemaTitles,
  reportCinemaProgress,
} from "./cinema.api";
import {
  BROWSE_PAGE_SIZE,
  EMPTY_BROWSE_QUERY,
  normalizeBrowseQuery,
  type CinemaBrowseQuery,
} from "./cinemaBrowseQuery";
import {
  DEMO_CINEMA_COLLECTION_CARDS,
  DEMO_CINEMA_HOME,
  DEMO_CINEMA_MADE_HERE,
  DEMO_CINEMA_OPEN_CALLS,
  DEMO_CINEMA_TITLE_CARDS,
  demoCollection,
  demoCurator,
  demoFacets,
  demoFilmmaker,
  demoTitleById,
  demoTitleDetail,
  demoTitlesPage,
} from "./cinemaDemo.data";
import { demoPersonaFilms } from "./cinemaPersonaFilms.data";
import { cinemaQueryKeys } from "./cinemaQueryKeys";
import type { CinemaSource, CinemaSourceEnv } from "./cinemaSource";
import { demoCinemaCatalog, httpCinemaCatalog } from "./source/catalog";
import { demoCinemaPlayback, httpCinemaPlayback } from "./source/playback";
import { demoCinemaProgramme, httpCinemaProgramme } from "./source/programme";
import { useCinemaFacets, useCinemaTitlesInfinite } from "./useCinemaBrowse";
import {
  useCinemaCollection,
  useCinemaCollections,
} from "./useCinemaCollections";
import { useCinemaFilm, useCinemaTitleById } from "./useCinemaFilm";
import { useCinemaHome } from "./useCinemaHome";
import { useCinemaMadeHere } from "./useCinemaMadeHere";
import { useCinemaOpenCall, useCinemaOpenCalls } from "./useCinemaOpenCalls";
import { useCinemaCurator, useCinemaFilmmaker } from "./useCinemaPeople";
import { useCinemaPersonaFilms } from "./useCinemaPersonaFilms";
import { usePlaybackSession, useReportProgress } from "./useCinemaPlayback";
import { CinemaSourceProvider } from "./useCinemaSource";

// The seam still reads the demo flag when a provider injects the source.
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("./cinema.api");

const env: CinemaSourceEnv = { queryClient: new QueryClient() };
const demoCatalog = demoCinemaCatalog(env);
const demoProgramme = demoCinemaProgramme(env);
const demoPlayback = demoCinemaPlayback(env);
const liveCatalog = httpCinemaCatalog(env);
const liveProgramme = httpCinemaProgramme(env);
const livePlayback = httpCinemaPlayback(env);

const KNOWN_CARD = DEMO_CINEMA_TITLE_CARDS[0]!;
const KNOWN_COLLECTION_SLUG = DEMO_CINEMA_COLLECTION_CARDS[0]!.slug;
const KNOWN_OPEN_CALL = DEMO_CINEMA_OPEN_CALLS[0]!;
const KNOWN_FILMMAKER_HANDLE = "maria-vasconcelos";
const KNOWN_CURATOR_HANDLE = "joao-ribeiro";
const UNKNOWN = "nobody-made-this";

async function expectApiNotFound(read: Promise<unknown>, code: string) {
  const error = await read.then(
    () => null,
    (caught: unknown) => caught,
  );
  expect(error).toBeInstanceOf(ApiError);
  expect(error).toMatchObject({ status: 404, message: code, data: { code } });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("demo Cinema catalog", () => {
  it("answers the hub, made here and persona fixtures", async () => {
    await expect(demoCatalog.readHome()).resolves.toBe(DEMO_CINEMA_HOME);
    await expect(demoCatalog.readMadeHere()).resolves.toBe(
      DEMO_CINEMA_MADE_HERE,
    );
    await expect(demoCatalog.readPersonaFilms("persona-1")).resolves.toEqual(
      demoPersonaFilms("persona-1"),
    );
  });

  it("answers a browse page and the facets from the fixtures", async () => {
    const query = normalizeBrowseQuery(EMPTY_BROWSE_QUERY);
    await expect(
      demoCatalog.readTitlesPage(query, 1, BROWSE_PAGE_SIZE),
    ).resolves.toEqual(demoTitlesPage(query, 1, BROWSE_PAGE_SIZE));
    await expect(demoCatalog.readFacets(null)).resolves.toEqual(
      demoFacets(null),
    );
    await expect(demoCatalog.readFacets("short")).resolves.toEqual(
      demoFacets("short"),
    );
  });

  it("answers a known film by slug and by id", async () => {
    await expect(demoCatalog.readTitleBySlug(KNOWN_CARD.slug)).resolves.toEqual(
      demoTitleDetail(KNOWN_CARD.slug),
    );
    await expect(demoCatalog.readTitleById(KNOWN_CARD.id)).resolves.toEqual(
      demoTitleById(KNOWN_CARD.id),
    );
  });

  it("rejects an unknown film with the API's 404", async () => {
    await expectApiNotFound(
      demoCatalog.readTitleBySlug(UNKNOWN),
      "cinema_title_not_found",
    );
    await expectApiNotFound(
      demoCatalog.readTitleById(UNKNOWN),
      "cinema_title_not_found",
    );
  });
});

describe("demo Cinema programme", () => {
  it("answers the collections and open calls fixtures", async () => {
    await expect(demoProgramme.readCollections()).resolves.toBe(
      DEMO_CINEMA_COLLECTION_CARDS,
    );
    await expect(demoProgramme.readOpenCalls()).resolves.toBe(
      DEMO_CINEMA_OPEN_CALLS,
    );
    await expect(
      demoProgramme.readOpenCall(KNOWN_OPEN_CALL.slug),
    ).resolves.toBe(KNOWN_OPEN_CALL);
  });

  it("answers a known collection, filmmaker and curator", async () => {
    await expect(
      demoProgramme.readCollection(KNOWN_COLLECTION_SLUG),
    ).resolves.toEqual(demoCollection(KNOWN_COLLECTION_SLUG));
    await expect(
      demoProgramme.readFilmmaker(KNOWN_FILMMAKER_HANDLE),
    ).resolves.toEqual(demoFilmmaker(KNOWN_FILMMAKER_HANDLE));
    await expect(
      demoProgramme.readCurator(KNOWN_CURATOR_HANDLE),
    ).resolves.toEqual(demoCurator(KNOWN_CURATOR_HANDLE));
  });

  it("rejects an unknown slug or handle with the API's own 404 code", async () => {
    await expectApiNotFound(
      demoProgramme.readCollection(UNKNOWN),
      "cinema_collection_not_found",
    );
    await expectApiNotFound(
      demoProgramme.readFilmmaker(UNKNOWN),
      "cinema_filmmaker_not_found",
    );
    await expectApiNotFound(
      demoProgramme.readCurator(UNKNOWN),
      "cinema_curator_not_found",
    );
    await expectApiNotFound(
      demoProgramme.readOpenCall(UNKNOWN),
      "cinema_open_call_not_found",
    );
  });
});

describe("demo Cinema playback", () => {
  it("has no playable asset", async () => {
    await expectApiNotFound(
      demoPlayback.createPlaybackSession(KNOWN_CARD.id),
      "cinema_title_no_playable_asset",
    );
  });

  it("resolves a progress report without counting a view", async () => {
    await expect(
      demoPlayback.reportProgress(KNOWN_CARD.id, 42),
    ).resolves.toEqual({ positionSeconds: 42, viewCounted: false });
  });
});

describe("live Cinema areas forward to the API", () => {
  const signal = new AbortController().signal;

  it("passes every catalog argument and the signal through", async () => {
    const query = normalizeBrowseQuery(EMPTY_BROWSE_QUERY);
    vi.mocked(getCinemaHome).mockResolvedValue(DEMO_CINEMA_HOME);
    await expect(liveCatalog.readHome(signal)).resolves.toBe(DEMO_CINEMA_HOME);
    expect(getCinemaHome).toHaveBeenCalledWith(signal);

    await liveCatalog.readTitlesPage(query, 2, 24, signal);
    expect(getCinemaTitles).toHaveBeenCalledWith(query, 2, 24, signal);
    await liveCatalog.readFacets("film", signal);
    expect(getCinemaFacets).toHaveBeenCalledWith("film", signal);
    await liveCatalog.readTitleBySlug("a-slug", signal);
    expect(getCinemaTitleBySlug).toHaveBeenCalledWith("a-slug", signal);
    await liveCatalog.readTitleById("an-id", signal);
    expect(getCinemaTitleById).toHaveBeenCalledWith("an-id", signal);
    await liveCatalog.readMadeHere(signal);
    expect(getCinemaMadeHere).toHaveBeenCalledWith(signal);
    await liveCatalog.readPersonaFilms("persona-1", signal);
    expect(getCinemaPersonaFilms).toHaveBeenCalledWith("persona-1", signal);
  });

  it("passes every programme argument and the signal through", async () => {
    vi.mocked(getCinemaOpenCalls).mockResolvedValue(DEMO_CINEMA_OPEN_CALLS);
    await expect(liveProgramme.readOpenCalls(signal)).resolves.toBe(
      DEMO_CINEMA_OPEN_CALLS,
    );
    expect(getCinemaOpenCalls).toHaveBeenCalledWith(signal);

    await liveProgramme.readCollections(signal);
    expect(getCinemaCollections).toHaveBeenCalledWith(signal);
    await liveProgramme.readCollection("a-collection", signal);
    expect(getCinemaCollection).toHaveBeenCalledWith("a-collection", signal);
    await liveProgramme.readFilmmaker("a-filmmaker", signal);
    expect(getCinemaFilmmaker).toHaveBeenCalledWith("a-filmmaker", signal);
    await liveProgramme.readCurator("a-curator", signal);
    expect(getCinemaCurator).toHaveBeenCalledWith("a-curator", signal);
    await liveProgramme.readOpenCall("a-call", signal);
    expect(getCinemaOpenCall).toHaveBeenCalledWith("a-call", signal);
  });

  it("passes the playback arguments through", async () => {
    await livePlayback.createPlaybackSession("an-id");
    expect(createCinemaPlaybackSession).toHaveBeenCalledWith("an-id");
    await livePlayback.reportProgress("an-id", 30);
    expect(reportCinemaProgress).toHaveBeenCalledWith("an-id", 30);
  });
});

function stubSource(scope: CinemaSource["scope"]): CinemaSource {
  const partialSource: Partial<CinemaSource> = {
    scope,
    capabilities: {
      isServerKept: scope === "live",
      hasShowcasePages: scope === "demo",
    },
    ...demoCinemaCatalog(env),
    ...demoCinemaProgramme(env),
    readHome: vi.fn(() => Promise.resolve(DEMO_CINEMA_HOME)),
    readTitlesPage: vi.fn(
      (query: CinemaBrowseQuery, page: number, pageSize: number) =>
        Promise.resolve(demoTitlesPage(query, page, pageSize)),
    ),
    createPlaybackSession: vi.fn(() => new Promise<never>(() => undefined)),
    reportProgress: vi.fn((_titleId: string, positionSeconds: number) =>
      Promise.resolve({ positionSeconds, viewCounted: true }),
    ),
  };
  return partialSource as CinemaSource;
}

function setup(source: CinemaSource) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <CinemaSourceProvider source={source}>{children}</CinemaSourceProvider>
    </QueryClientProvider>
  );
  const cachedKeys = () =>
    queryClient
      .getQueryCache()
      .getAll()
      .map((query) => query.queryKey);
  return { queryClient, wrapper, cachedKeys };
}

describe.each(["demo", "live"] as const)("Cinema hooks, %s scope", (scope) => {
  const isDemoMode = scope === "demo";

  it("keys the hub and made here as before", async () => {
    const source = stubSource(scope);
    const { wrapper, cachedKeys } = setup(source);
    const { result } = renderHook(
      () => ({ home: useCinemaHome(), madeHere: useCinemaMadeHere() }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.home.isSuccess).toBe(true));
    expect(result.current.home.data).toBe(DEMO_CINEMA_HOME);
    expect(source.readHome).toHaveBeenCalledWith(expect.any(AbortSignal));
    expect(cachedKeys()).toEqual([
      cinemaQueryKeys.home(isDemoMode),
      cinemaQueryKeys.madeHere(isDemoMode),
    ]);
  });

  it("keys browse and facets as before and reads a normalized query", async () => {
    const source = stubSource(scope);
    const { wrapper, cachedKeys } = setup(source);
    const normalizedQuery = normalizeBrowseQuery(EMPTY_BROWSE_QUERY);
    const { result } = renderHook(
      () => ({
        titles: useCinemaTitlesInfinite(EMPTY_BROWSE_QUERY),
        facets: useCinemaFacets(null),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.titles.isSuccess).toBe(true));
    expect(source.readTitlesPage).toHaveBeenCalledWith(
      normalizedQuery,
      1,
      BROWSE_PAGE_SIZE,
      expect.any(AbortSignal),
    );
    expect(cachedKeys()).toEqual([
      cinemaQueryKeys.titles(isDemoMode, normalizedQuery),
      cinemaQueryKeys.facets(isDemoMode, null),
    ]);
  });

  it("keys a film by slug and by id as before", () => {
    const { wrapper, cachedKeys } = setup(stubSource(scope));
    renderHook(
      () => ({
        film: useCinemaFilm(KNOWN_CARD.slug),
        card: useCinemaTitleById(KNOWN_CARD.id),
      }),
      { wrapper },
    );
    expect(cachedKeys()).toEqual([
      cinemaQueryKeys.titleBySlug(isDemoMode, KNOWN_CARD.slug),
      cinemaQueryKeys.titleById(isDemoMode, KNOWN_CARD.id),
    ]);
  });

  it("keys the programme reads as before", () => {
    const { wrapper, cachedKeys } = setup(stubSource(scope));
    renderHook(
      () => ({
        collections: useCinemaCollections(),
        collection: useCinemaCollection(KNOWN_COLLECTION_SLUG),
        filmmaker: useCinemaFilmmaker(KNOWN_FILMMAKER_HANDLE),
        curator: useCinemaCurator(KNOWN_CURATOR_HANDLE),
        openCalls: useCinemaOpenCalls(),
        openCall: useCinemaOpenCall(KNOWN_OPEN_CALL.slug),
      }),
      { wrapper },
    );
    expect(cachedKeys()).toEqual([
      cinemaQueryKeys.collections(isDemoMode),
      cinemaQueryKeys.collection(isDemoMode, KNOWN_COLLECTION_SLUG),
      cinemaQueryKeys.filmmaker(isDemoMode, KNOWN_FILMMAKER_HANDLE),
      cinemaQueryKeys.curator(isDemoMode, KNOWN_CURATOR_HANDLE),
      cinemaQueryKeys.openCalls(isDemoMode),
      cinemaQueryKeys.openCall(isDemoMode, KNOWN_OPEN_CALL.slug),
    ]);
  });

  it("keys the persona shelf as before", () => {
    const { wrapper, cachedKeys } = setup(stubSource(scope));
    renderHook(() => useCinemaPersonaFilms("persona-1", { isEnabled: true }), {
      wrapper,
    });
    expect(cachedKeys()).toEqual([
      cinemaQueryKeys.personaFilms(isDemoMode, "persona-1"),
    ]);
  });

  it("sends playback and progress through the port", async () => {
    const source = stubSource(scope);
    const { wrapper } = setup(source);
    const { result } = renderHook(
      () => ({
        session: usePlaybackSession(),
        progress: useReportProgress(KNOWN_CARD.id),
      }),
      { wrapper },
    );
    act(() => {
      result.current.session.mutate(KNOWN_CARD.id);
      result.current.progress.mutate(30);
    });
    await waitFor(() => expect(result.current.progress.isSuccess).toBe(true));
    expect(source.createPlaybackSession).toHaveBeenCalledWith(KNOWN_CARD.id);
    expect(source.reportProgress).toHaveBeenCalledWith(KNOWN_CARD.id, 30);
  });

  it("refreshes the hub, made here and title keys after watching", () => {
    const { queryClient, wrapper } = setup(stubSource(scope));
    const invalidate = vi.spyOn(queryClient, "invalidateQueries");
    const { unmount } = renderHook(() => useProgressReporter(null), {
      wrapper,
    });
    unmount();
    expect(invalidate.mock.calls.map(([filters]) => filters)).toEqual([
      { queryKey: cinemaQueryKeys.home(isDemoMode) },
      { queryKey: cinemaQueryKeys.madeHere(isDemoMode) },
      { queryKey: cinemaQueryKeys.titlePrefix },
    ]);
  });
});
