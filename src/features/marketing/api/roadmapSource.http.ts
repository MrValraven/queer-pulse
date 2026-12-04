import type { RoadmapBoard, RoadmapSource } from "./roadmapSource";
import {
  getMyRoadmapVotes,
  getRoadmap,
  submitRoadmapIdea,
  type RoadmapResponseDTO,
} from "./roadmap.api";

function boardFromDto(dto: RoadmapResponseDTO): RoadmapBoard {
  return {
    heroStats: dto.heroStats,
    shipped: dto.shipped.map((item) => ({ ...item, date: item.date ?? "" })),
    building: dto.building.map((item) => ({
      ...item,
      stage: item.stage ?? "",
      eta: item.eta ?? "",
    })),
    planned: dto.planned,
    backlog: dto.backlog,
    topIdeas: dto.topIdeas.map((idea) => ({
      id: idea.id,
      text: idea.text,
      votes: idea.votes,
    })),
    notBuilding: dto.notBuilding,
  };
}

/** The live roadmap adapter: `GET /roadmap` (the admin owns the content),
 *  the member's own votes and the idea submit. It never imports a fixture. */
export function createHttpRoadmapSource(): RoadmapSource {
  return {
    scope: "live",
    capabilities: { isVoteListMemberOnly: true },
    readRoadmap: async () => boardFromDto(await getRoadmap()),
    readMyVotes: () => getMyRoadmapVotes(),
    submitIdea: (text) => submitRoadmapIdea(text),
  };
}
