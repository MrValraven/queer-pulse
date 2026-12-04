import { useQuery } from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { RoadmapBoard } from "./roadmapSource";
import { useRoadmapSource } from "./useRoadmapSource";

// ── View model ──────────────────────────────────────────────────────────────
// The Roadmap page and its cards render this directly. Both adapters converge
// on the board (`RoadmapBoard`), and this hook adds the query state.

export interface RoadmapView extends RoadmapBoard {
  /** True while the initial live fetch is in flight (demo resolves instantly). */
  loading: boolean;
  /**
   * True when the roadmap read failed (DES-22). The page MUST branch on this
   * before it renders the board: an outage drawn as three empty columns says
   * nothing is shipped, being built, or planned.
   */
  isError: boolean;
  /** Re-run the failed read, for the error state's retry. */
  refetch: () => void;
}

const EMPTY: RoadmapBoard = {
  heroStats: [],
  shipped: [],
  building: [],
  planned: [],
  backlog: [],
  topIdeas: [],
  notBuilding: [],
};

/**
 * Data source for the public `/about/roadmap` page: hero stats plus the
 * shipped / building / planned / backlog columns, the top-voted ideas list,
 * and the not-building list. The demo adapter returns the page's own mocks;
 * the live one calls `GET /roadmap` once (the admin owns the content, this
 * hook is the public read).
 */
export function useRoadmap(): RoadmapView {
  const source = useRoadmapSource();

  const query = useQuery<RoadmapBoard>({
    queryKey: ["roadmap", isDemoScope(source.scope)],
    queryFn: () => source.readRoadmap(),
  });

  const refetch = () => void query.refetch();

  if (!query.data) {
    return {
      ...EMPTY,
      loading: query.isPending,
      isError: query.isError,
      refetch,
    };
  }

  return { ...query.data, loading: false, isError: false, refetch };
}
