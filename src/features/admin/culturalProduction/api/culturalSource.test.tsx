import type { ReactNode } from "react";
import { QueryClient } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import type { SourceScope } from "../../../../shared/api/sourceScope";
import { TestProviders } from "../../../../test/TestProviders";
import {
  demoCulturalTaskDueCount,
  demoGetCulturalIdea,
  demoListCulturalTasks,
  demoSearchCulturalStaff,
  resetDemoCulturalProduction,
} from "../culturalProductionDemoStore";
import type {
  CulturalIdeaDTO,
  CulturalTaskFilters,
} from "./culturalProduction.types";
import { culturalKeys, culturalKeysFor } from "./culturalProductionKeys";
import type { CulturalSource } from "./culturalSource";
import { createDemoCulturalSource } from "./culturalSource.demo";
import { createHttpCulturalSource } from "./culturalSource.http";
import { useCulturalIdea } from "./useCulturalIdeas";
import { CulturalWorkspaceProvider } from "./useCulturalWorkspace";

type GetCulturalIdea = (
  ideaId: string,
  signal?: AbortSignal,
) => Promise<unknown>;
type GetCulturalTasks = (
  filters: unknown,
  signal?: AbortSignal,
) => Promise<unknown>;
type GetCulturalTaskDueCount = (
  signal?: AbortSignal,
) => Promise<{ count: number }>;
type AssignCulturalTask = (
  taskId: string,
  body: { userId: string },
) => Promise<unknown>;

interface CulturalApiMocks {
  getCulturalIdea: Mock<GetCulturalIdea>;
  getCulturalTasks: Mock<GetCulturalTasks>;
  getCulturalTaskDueCount: Mock<GetCulturalTaskDueCount>;
  assignCulturalTask: Mock<AssignCulturalTask>;
}

const apiMocks: CulturalApiMocks = vi.hoisted(() => ({
  getCulturalIdea: vi.fn<GetCulturalIdea>(() =>
    Promise.resolve({ id: "idea-from-server" }),
  ),
  getCulturalTasks: vi.fn<GetCulturalTasks>(() =>
    Promise.resolve({ items: [] }),
  ),
  getCulturalTaskDueCount: vi.fn<GetCulturalTaskDueCount>(() =>
    Promise.resolve({ count: 4 }),
  ),
  assignCulturalTask: vi.fn<AssignCulturalTask>(() =>
    Promise.resolve({ id: "task-from-server" }),
  ),
}));

// The HTTP adapter's routes. Only the ones under test answer; the demo
// adapter and the injected stub never reach this module.
vi.mock("./culturalProduction.api", () => ({
  getCulturalIdea: apiMocks.getCulturalIdea,
  getCulturalTasks: apiMocks.getCulturalTasks,
  getCulturalTaskDueCount: apiMocks.getCulturalTaskDueCount,
  assignCulturalTask: apiMocks.assignCulturalTask,
  shouldRetryCulturalRead: () => false,
  addCulturalIdeaComment: vi.fn(),
  backCulturalIdea: vi.fn(),
  createCulturalGuide: vi.fn(),
  createCulturalIdea: vi.fn(),
  createCulturalTask: vi.fn(),
  createCulturalTaskBatch: vi.fn(),
  deleteCulturalGuide: vi.fn(),
  deleteCulturalIdea: vi.fn(),
  deleteCulturalIdeaComment: vi.fn(),
  deleteCulturalTask: vi.fn(),
  getCulturalGuide: vi.fn(),
  getCulturalGuides: vi.fn(),
  getCulturalIdeas: vi.fn(),
  getCulturalTask: vi.fn(),
  replaceCulturalGuide: vi.fn(),
  searchCulturalStaff: vi.fn(),
  unassignCulturalTask: vi.fn(),
  unbackCulturalIdea: vi.fn(),
  updateCulturalIdea: vi.fn(),
  updateCulturalTask: vi.fn(),
}));

const BINGO_IDEA_ID = "demo-idea-drag-bingo";
const EVERYONE_ALL_STATUSES: CulturalTaskFilters = {
  assignedTo: null,
  status: null,
};
const SCOPES: readonly SourceScope[] = ["demo", "live"];

beforeEach(() => {
  resetDemoCulturalProduction();
  apiMocks.getCulturalIdea.mockClear();
  apiMocks.getCulturalTasks.mockClear();
  apiMocks.getCulturalTaskDueCount.mockClear();
  apiMocks.assignCulturalTask.mockClear();
});

describe("culturalKeysFor", () => {
  it.each(SCOPES)("builds the %s keys byte for byte", (scope) => {
    const isDemoMode = scope === "demo";
    const keys = culturalKeysFor(scope);
    expect(keys.ideas()).toEqual(culturalKeys.ideas(isDemoMode));
    expect(keys.idea(BINGO_IDEA_ID)).toEqual(
      culturalKeys.idea(BINGO_IDEA_ID, isDemoMode),
    );
    expect(keys.tasks(EVERYONE_ALL_STATUSES)).toEqual(
      culturalKeys.tasks(EVERYONE_ALL_STATUSES, isDemoMode),
    );
    expect(keys.task("task-1")).toEqual(
      culturalKeys.task("task-1", isDemoMode),
    );
    expect(keys.dueCount()).toEqual(culturalKeys.dueCount(isDemoMode));
    expect(keys.guides()).toEqual(culturalKeys.guides(isDemoMode));
    expect(keys.guide("guide-1")).toEqual(
      culturalKeys.guide("guide-1", isDemoMode),
    );
    expect(keys.staffSearch("marta")).toEqual(
      culturalKeys.staffSearch("marta", isDemoMode),
    );
    expect([
      keys.root,
      keys.ideasRoot,
      keys.ideaRoot,
      keys.tasksRoot,
      keys.taskRoot,
      keys.dueCountRoot,
      keys.guidesRoot,
      keys.guideRoot,
      keys.staffSearchRoot,
    ]).toEqual([
      culturalKeys.root,
      culturalKeys.ideasRoot,
      culturalKeys.ideaRoot,
      culturalKeys.tasksRoot,
      culturalKeys.taskRoot,
      culturalKeys.dueCountRoot,
      culturalKeys.guidesRoot,
      culturalKeys.guideRoot,
      culturalKeys.staffSearchRoot,
    ]);
  });
});

describe("demo cultural adapter", () => {
  const source = createDemoCulturalSource();

  it("answers from the browser, so its reads never go stale", () => {
    expect(source.scope).toBe("demo");
    expect(source.capabilities.isServerKept).toBe(false);
  });

  it("reads what the demo store answers", async () => {
    expect(await source.readIdea(BINGO_IDEA_ID)).toEqual(
      demoGetCulturalIdea(BINGO_IDEA_ID),
    );
    expect(await source.readTasks(EVERYONE_ALL_STATUSES)).toEqual(
      demoListCulturalTasks(EVERYONE_ALL_STATUSES),
    );
    expect(await source.readTaskDueCount()).toBe(
      demoCulturalTaskDueCount().count,
    );
    expect(await source.searchStaff("")).toEqual(demoSearchCulturalStaff(""));
  });

  it("writes through the demo store and answers the stored idea", async () => {
    const answer = await source.addIdeaComment(BINGO_IDEA_ID, {
      body: "Ask the venue about Friday",
    });
    expect(answer).toEqual(demoGetCulturalIdea(BINGO_IDEA_ID));
    expect(
      answer.comments.some(
        (comment) => comment.body === "Ask the venue about Friday",
      ),
    ).toBe(true);
  });
});

describe("HTTP cultural adapter", () => {
  const source = createHttpCulturalSource();

  it("reads from the server, so its reads go stale", () => {
    expect(source.scope).toBe("live");
    expect(source.capabilities.isServerKept).toBe(true);
  });

  it("forwards each read to its route with the signal", async () => {
    const controller = new AbortController();
    await source.readIdea("idea-1", controller.signal);
    expect(apiMocks.getCulturalIdea).toHaveBeenCalledWith(
      "idea-1",
      controller.signal,
    );
    await source.readTasks(EVERYONE_ALL_STATUSES, controller.signal);
    expect(apiMocks.getCulturalTasks).toHaveBeenCalledWith(
      EVERYONE_ALL_STATUSES,
      controller.signal,
    );
    expect(await source.readTaskDueCount(controller.signal)).toBe(4);
    expect(apiMocks.getCulturalTaskDueCount).toHaveBeenCalledWith(
      controller.signal,
    );
  });

  it("forwards a write to its route", async () => {
    await source.assignTask("task-1", { userId: "staff-1" });
    expect(apiMocks.assignCulturalTask).toHaveBeenCalledWith("task-1", {
      userId: "staff-1",
    });
  });
});

describe("useCulturalIdea through an injected cultural source", () => {
  function stubSource(
    scope: SourceScope,
    isServerKept: boolean,
    idea: CulturalIdeaDTO,
  ): {
    source: CulturalSource;
    readIdea: Mock<CulturalSource["readIdea"]>;
  } {
    const readIdea = vi.fn<CulturalSource["readIdea"]>(() =>
      Promise.resolve(idea),
    );
    const source = {
      scope,
      capabilities: { isServerKept },
      readIdea,
    } as unknown as CulturalSource;
    return { source, readIdea };
  }

  // TestProviders forces demo mode, so a live stub also shows the injected
  // source winning over the demo flag.
  it.each([
    { scope: "demo" as const, isServerKept: false, staleTime: Infinity },
    { scope: "live" as const, isServerKept: true, staleTime: 30_000 },
  ])(
    "reads through a $scope stub with its stale time and key",
    async ({ scope, isServerKept, staleTime }) => {
      const idea = demoGetCulturalIdea(BINGO_IDEA_ID);
      const { source, readIdea } = stubSource(scope, isServerKept, idea);
      const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });
      const wrapper = ({ children }: { children: ReactNode }) => (
        <TestProviders queryClient={queryClient}>
          <CulturalWorkspaceProvider source={source}>
            {children}
          </CulturalWorkspaceProvider>
        </TestProviders>
      );
      const { result } = renderHook(() => useCulturalIdea(BINGO_IDEA_ID), {
        wrapper,
      });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual(idea);
      expect(readIdea).toHaveBeenCalledWith(
        BINGO_IDEA_ID,
        expect.any(AbortSignal),
      );
      const query = queryClient.getQueryCache().find({
        queryKey: culturalKeys.idea(BINGO_IDEA_ID, scope === "demo"),
        exact: true,
      });
      expect(query?.observers[0]?.options.staleTime).toBe(staleTime);
    },
  );
});
