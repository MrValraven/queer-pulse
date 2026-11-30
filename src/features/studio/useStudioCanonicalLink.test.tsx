import { render, waitFor } from "@testing-library/react";
import {
  BrowserRouter,
  Route,
  Routes,
  type NavigateFunction,
  type NavigateOptions,
  type To,
} from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../app/routeMap";
import type { StudioLinkItemKind } from "./studioLinkParam";
import { STUDIO_PLAYLIST_ROUTE, STUDIO_TRACK_ROUTE } from "./studioPaths";
import {
  useStudioCanonicalLink,
  useStudioRouteLinkParam,
} from "./useStudioCanonicalLink";

// Every navigate the hook makes is recorded, then handed to the real one.
const navigateSpy = vi.hoisted(() => vi.fn());
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => {
      const realNavigate = actual.useNavigate();
      return ((to: To | number, options?: NavigateOptions) => {
        navigateSpy(to, options);
        return typeof to === "number"
          ? realNavigate(to)
          : realNavigate(to, options);
      }) as NavigateFunction;
    },
  };
});

const TRACK_ID = "7c2d90e1-0000-4000-8000-000000000001";
const PLAYLIST_ID = "052f33ca-0000-4000-8000-000000000001";

function CanonicalLinkHarness({
  kind,
  item,
}: {
  kind: StudioLinkItemKind;
  item: { id: string; name: string } | null;
}) {
  const requestedLinkParam = useStudioRouteLinkParam();
  useStudioCanonicalLink(kind, item, requestedLinkParam);
  return null;
}

/** The harness on the old and the readable routes, as the pages are. */
function routedHarness(
  kind: StudioLinkItemKind,
  item: { id: string; name: string } | null,
) {
  const harness = <CanonicalLinkHarness kind={kind} item={item} />;
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routes.studioTrack} element={harness} />
        <Route path={STUDIO_TRACK_ROUTE} element={harness} />
        <Route path={routes.studioCollection} element={harness} />
        <Route path={STUDIO_PLAYLIST_ROUTE} element={harness} />
      </Routes>
    </BrowserRouter>
  );
}

/** Mounts the routed harness at `url` in the window's own history. */
function renderAt(
  url: string,
  kind: StudioLinkItemKind,
  item: { id: string; name: string } | null,
) {
  window.history.replaceState(null, "", url);
  return render(routedHarness(kind, item));
}

function currentUrl(): string {
  return window.location.pathname + window.location.search;
}

beforeEach(() => {
  navigateSpy.mockClear();
});

describe("useStudioCanonicalLink", () => {
  it("replaces an old track link keeping t and line", async () => {
    window.history.replaceState(null, "", "/");
    const historyLengthBefore = window.history.length;
    renderAt(`/studio/track?id=${TRACK_ID}&t=42&line=3`, "track", {
      id: TRACK_ID,
      name: "Silver Hour",
    });
    await waitFor(() =>
      expect(currentUrl()).toBe(
        "/studio/track/silver-hour-7c2d90e1?t=42&line=3",
      ),
    );
    expect(window.history.length).toBe(historyLengthBefore);
  });

  it("replaces a stale name", async () => {
    renderAt("/studio/playlist/old-name-052f33ca", "playlist", {
      id: PLAYLIST_ID,
      name: "Late Night Feelings",
    });
    await waitFor(() =>
      expect(currentUrl()).toBe(
        "/studio/playlist/late-night-feelings-052f33ca",
      ),
    );
  });

  it("leaves a canonical URL alone", () => {
    renderAt("/studio/track/silver-hour-7c2d90e1?t=42", "track", {
      id: TRACK_ID,
      name: "Silver Hour",
    });
    expect(navigateSpy).not.toHaveBeenCalled();
    expect(currentUrl()).toBe("/studio/track/silver-hour-7c2d90e1?t=42");
  });

  it("leaves a bare demo route alone", () => {
    renderAt("/studio/track", "track", {
      id: "demo-track-cidade-dos-santos-06",
      name: "Carta para a santa",
    });
    expect(navigateSpy).not.toHaveBeenCalled();
    expect(currentUrl()).toBe("/studio/track");
  });

  it("leaves the address alone when the item is renamed on the page", () => {
    const view = renderAt("/studio/track/a-7c2d90e1", "track", {
      id: TRACK_ID,
      name: "A",
    });
    view.rerender(routedHarness("track", { id: TRACK_ID, name: "B" }));
    expect(navigateSpy).not.toHaveBeenCalled();
    expect(currentUrl()).toBe("/studio/track/a-7c2d90e1");
  });
});
