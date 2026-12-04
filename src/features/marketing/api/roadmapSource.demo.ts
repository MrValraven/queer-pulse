import type { RoadmapBoard, RoadmapSource } from "./roadmapSource";

/** The page's own mocks reshaped into the board, byte for byte the same demo
 *  experience. The `roadmap.data` mock loads on demand so it never ships in
 *  the live bundle. */
async function demoBoard(): Promise<RoadmapBoard> {
  const {
    HERO_STATS,
    SHIPPED,
    BUILDING,
    PLANNED,
    BACKLOG,
    TOP_IDEAS,
    NOT_BUILDING,
  } = await import("../roadmap.data");
  return {
    heroStats: HERO_STATS,
    shipped: SHIPPED,
    building: BUILDING,
    planned: PLANNED,
    backlog: BACKLOG,
    topIdeas: TOP_IDEAS.map((idea) => ({ ...idea })),
    notBuilding: NOT_BUILDING,
  };
}

/** The demo roadmap adapter: no network. Demo has no persisted voting (each
 *  page load starts fresh and the page tracks its own local "voted" state),
 *  so the vote list is empty, and an idea answers pending at once. */
export function createDemoRoadmapSource(): RoadmapSource {
  return {
    scope: "demo",
    capabilities: { isVoteListMemberOnly: false },
    readRoadmap: demoBoard,
    readMyVotes: () => Promise.resolve([]),
    submitIdea: () => Promise.resolve({ status: "pending" as const }),
  };
}
