import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type {
  BacklogItem,
  BuildingItem,
  IdeaItem,
  NotBuildingItem,
  PlannedItem,
  ShippedItem,
} from "../roadmap.data";
import type { HeroStatDTO } from "./roadmap.api";

/**
 * The public roadmap board both adapters resolve to. The Roadmap page and its
 * cards render it directly, so the DTO-null to view-field fallback mapping
 * (date, stage and eta default to "") lives in the live adapter, never in the
 * page or cards.
 */
export interface RoadmapBoard {
  heroStats: HeroStatDTO[];
  shipped: ShippedItem[];
  building: BuildingItem[];
  planned: PlannedItem[];
  /** "Someday": public backlog-column items. */
  backlog: BacklogItem[];
  topIdeas: IdeaItem[];
  /** "Not building this, and why": dismissed ideas with a public reason. */
  notBuilding: NotBuildingItem[];
}

/** Sync facts about a roadmap adapter, named after the behaviour they
 *  switch. */
export interface RoadmapSourceCapabilities {
  /**
   * True when the member's vote list comes from a members-only route, so a
   * signed-out visitor's read is skipped (it would only 401). Demo answers
   * false: the list answers for everyone with no request.
   */
  readonly isVoteListMemberOnly: boolean;
}

/**
 * The roadmap's data port (ADR 0002). `useRoadmapSource` picks the HTTP or
 * the demo adapter once; `roadmapSource.http.ts` and `roadmapSource.demo.ts`
 * hold them. Casting and taking back a vote stay outside it.
 */
export interface RoadmapSource extends FeatureSourceBase {
  readonly capabilities: RoadmapSourceCapabilities;
  readonly readRoadmap: () => Promise<RoadmapBoard>;
  /** Ids of the items and ideas the signed-in member already voted for. */
  readonly readMyVotes: () => Promise<string[]>;
  /** Sends an idea to the moderation queue, where it waits as pending. */
  readonly submitIdea: (text: string) => Promise<{ status: "pending" }>;
}
