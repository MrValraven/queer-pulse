import { afterEach, describe, expect, it, vi } from "vitest";
import {
  BACKLOG,
  BUILDING,
  HERO_STATS,
  NOT_BUILDING,
  PLANNED,
  SHIPPED,
  TOP_IDEAS,
} from "../roadmap.data";
import * as roadmapApi from "./roadmap.api";
import type { RoadmapResponseDTO } from "./roadmap.api";
import { createDemoRoadmapSource } from "./roadmapSource.demo";
import { createHttpRoadmapSource } from "./roadmapSource.http";

vi.mock("./roadmap.api");

const responseDto: RoadmapResponseDTO = {
  heroStats: [{ kind: "shipped", count: 1 }],
  shipped: [
    {
      id: "s1",
      category: "Events",
      name: "Shipped card",
      description: "",
      date: null,
      requested: false,
      committed: true,
      latestSlip: null,
    },
  ],
  building: [
    {
      id: "b1",
      category: "Events",
      name: "Building card",
      description: "",
      stage: null,
      eta: null,
      progress: 40,
      requested: false,
      committed: true,
      latestSlip: null,
    },
  ],
  planned: [],
  backlog: [],
  topIdeas: [{ id: "i1", text: "Dark mode for flyers", votes: 7 }],
  notBuilding: [],
};

describe("demo roadmap source", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("names its scope and capabilities", () => {
    const source = createDemoRoadmapSource();
    expect(source.scope).toBe("demo");
    expect(source.capabilities).toEqual({ isVoteListMemberOnly: false });
  });

  it("answers the board from the page's own mocks", async () => {
    const source = createDemoRoadmapSource();
    expect(await source.readRoadmap()).toEqual({
      heroStats: HERO_STATS,
      shipped: SHIPPED,
      building: BUILDING,
      planned: PLANNED,
      backlog: BACKLOG,
      topIdeas: TOP_IDEAS,
      notBuilding: NOT_BUILDING,
    });
    expect(roadmapApi.getRoadmap).not.toHaveBeenCalled();
  });

  it("copies each top idea, so a local vote never edits the fixture", async () => {
    const source = createDemoRoadmapSource();
    const board = await source.readRoadmap();
    expect(board.topIdeas[0]).not.toBe(TOP_IDEAS[0]);
  });

  it("answers an empty vote list and a pending idea with nothing sent", async () => {
    const source = createDemoRoadmapSource();
    expect(await source.readMyVotes()).toEqual([]);
    expect(await source.submitIdea("A quieter map")).toEqual({
      status: "pending",
    });
    expect(roadmapApi.getMyRoadmapVotes).not.toHaveBeenCalled();
    expect(roadmapApi.submitRoadmapIdea).not.toHaveBeenCalled();
  });
});

describe("live roadmap source", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("names its scope and capabilities", () => {
    const source = createHttpRoadmapSource();
    expect(source.scope).toBe("live");
    expect(source.capabilities).toEqual({ isVoteListMemberOnly: true });
  });

  it("maps the board, filling a missing date, stage and eta with empty text", async () => {
    vi.mocked(roadmapApi.getRoadmap).mockResolvedValue(responseDto);
    const source = createHttpRoadmapSource();
    const board = await source.readRoadmap();
    expect(board.shipped[0]!.date).toBe("");
    expect(board.building[0]!.stage).toBe("");
    expect(board.building[0]!.eta).toBe("");
    expect(board.topIdeas).toEqual([
      { id: "i1", text: "Dark mode for flyers", votes: 7 },
    ]);
    expect(board.heroStats).toBe(responseDto.heroStats);
  });

  it("reads the member's votes and submits an idea at their endpoints", async () => {
    vi.mocked(roadmapApi.getMyRoadmapVotes).mockResolvedValue(["i1"]);
    vi.mocked(roadmapApi.submitRoadmapIdea).mockResolvedValue({
      status: "pending",
    });
    const source = createHttpRoadmapSource();
    expect(await source.readMyVotes()).toEqual(["i1"]);
    expect(await source.submitIdea("A quieter map")).toEqual({
      status: "pending",
    });
    expect(roadmapApi.submitRoadmapIdea).toHaveBeenCalledWith("A quieter map");
  });
});
