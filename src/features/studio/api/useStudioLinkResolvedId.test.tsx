import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEMO_DEFAULT_PLAYLIST_ID } from "../studioCollection.data";
import { clearRememberedStudioLinkIds } from "../studioLinkParam";
import { studioPlaylistPath } from "../studioPaths";
import { demoStudioPlaylist, resetDemoPlaylists } from "./studioDemoPlaylists";
import { studioKeys } from "./studioQueryKeys";
import { useStudioLinkResolvedId } from "./useStudioLinkResolvedId";
import { useStudioPlaylist } from "./useStudioPlaylist";

const PLAYLIST_ID = "052f33ca-1b2c-4d5e-8f90-123456789abc";
const PLAYLIST_LINK_PARAM = "late-night-feelings-052f33ca";

const getStudioPlaylist = vi.hoisted(() => vi.fn());

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("./useStudioAccess", () => ({
  useStudioAccess: () => ({ hasAccess: true }),
}));
vi.mock("./studioPlaylists.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./studioPlaylists.api")>()),
  getStudioPlaylist: (playlistIdOrLinkParam: string) =>
    getStudioPlaylist(playlistIdOrLinkParam) as unknown,
}));

function setup() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { queryClient, wrapper };
}

/** Link queries that asked for something. The resolver's link query always
 *  mounts, so a disabled one sits in the cache without ever fetching. */
function linkQueryCount(queryClient: QueryClient): number {
  return queryClient
    .getQueryCache()
    .findAll({ queryKey: ["studio", "link"] })
    .filter(
      (query) =>
        query.state.status !== "pending" ||
        query.state.fetchStatus === "fetching",
    ).length;
}

beforeEach(() => {
  resetDemoPlaylists();
  clearRememberedStudioLinkIds();
  getStudioPlaylist.mockReset();
  getStudioPlaylist.mockImplementation(() =>
    Promise.resolve({
      ...demoStudioPlaylist(DEMO_DEFAULT_PLAYLIST_ID),
      id: PLAYLIST_ID,
      name: "Late Night Feelings",
    }),
  );
});

describe("useStudioLinkResolvedId", () => {
  it("uses a uuid as is and reads nothing extra", async () => {
    const { queryClient, wrapper } = setup();
    const { result } = renderHook(() => useStudioPlaylist(PLAYLIST_ID), {
      wrapper,
    });
    await waitFor(() => expect(result.current.playlist?.id).toBe(PLAYLIST_ID));
    expect(getStudioPlaylist).toHaveBeenCalledTimes(1);
    expect(getStudioPlaylist).toHaveBeenCalledWith(PLAYLIST_ID);
    expect(linkQueryCount(queryClient)).toBe(0);
  });

  it("uses a remembered param without a request", async () => {
    studioPlaylistPath(PLAYLIST_ID, "Late Night Feelings");
    const { queryClient, wrapper } = setup();
    const { result } = renderHook(
      () => useStudioLinkResolvedId("playlist", PLAYLIST_LINK_PARAM),
      { wrapper },
    );
    expect(result.current).toEqual({
      resolvedId: PLAYLIST_ID,
      linkLoadState: null,
    });
    const { result: playlistResult } = renderHook(
      () => useStudioPlaylist(PLAYLIST_LINK_PARAM),
      { wrapper },
    );
    await waitFor(() =>
      expect(playlistResult.current.playlist?.id).toBe(PLAYLIST_ID),
    );
    expect(getStudioPlaylist).toHaveBeenCalledTimes(1);
    expect(getStudioPlaylist).toHaveBeenCalledWith(PLAYLIST_ID);
    expect(linkQueryCount(queryClient)).toBe(0);
  });

  it("resolves a pasted param once and seeds the uuid cache", async () => {
    const { queryClient, wrapper } = setup();
    const { result } = renderHook(
      () => useStudioLinkResolvedId("playlist", PLAYLIST_LINK_PARAM),
      { wrapper },
    );
    expect(result.current.resolvedId).toBeNull();
    expect(result.current.linkLoadState?.isLoading).toBe(true);
    await waitFor(() => expect(result.current.resolvedId).toBe(PLAYLIST_ID));
    expect(result.current.linkLoadState).toBeNull();
    expect(getStudioPlaylist).toHaveBeenCalledTimes(1);
    expect(getStudioPlaylist).toHaveBeenCalledWith(PLAYLIST_LINK_PARAM);
    expect(
      queryClient.getQueryData(studioKeys.playlist(false, PLAYLIST_ID)),
    ).toBeDefined();
  });

  it("reports not found for an unparseable param", () => {
    const { queryClient, wrapper } = setup();
    const { result } = renderHook(
      () => useStudioLinkResolvedId("playlist", "not a studio link"),
      { wrapper },
    );
    expect(result.current.resolvedId).toBeNull();
    expect(result.current.linkLoadState?.isNotFound).toBe(true);
    expect(getStudioPlaylist).not.toHaveBeenCalled();
    expect(linkQueryCount(queryClient)).toBe(0);
  });
});
