import type { ReactNode } from "react";
import { QueryClient } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import type { SourceScope } from "../../../../shared/api/sourceScope";
import { TestProviders } from "../../../../test/TestProviders";
import {
  demoGetLead,
  demoLeadDueCount,
  demoListLeads,
  demoSearchLeadStaff,
  resetDemoLeads,
} from "../leadsDemoStore";
import { leadKeys, leadKeysFor } from "./leadKeys";
import { EMPTY_LEAD_FILTERS, type LeadDTO } from "./leads.types";
import type { LeadSource } from "./leadSource";
import { createDemoLeadSource } from "./leadSource.demo";
import { createHttpLeadSource } from "./leadSource.http";
import { useLead } from "./useLead";
import { LeadWorkspaceProvider } from "./useLeadWorkspace";

type GetLead = (leadId: string, signal?: AbortSignal) => Promise<unknown>;
type GetLeads = (
  filters: unknown,
  cursor: string | null,
  signal?: AbortSignal,
) => Promise<unknown>;
type GetLeadDueCount = (signal?: AbortSignal) => Promise<{ count: number }>;
type AssignLeadStaff = (
  leadId: string,
  body: { userId: string },
) => Promise<unknown>;

interface LeadsApiMocks {
  getLead: Mock<GetLead>;
  getLeads: Mock<GetLeads>;
  getLeadDueCount: Mock<GetLeadDueCount>;
  assignLeadStaff: Mock<AssignLeadStaff>;
}

const apiMocks: LeadsApiMocks = vi.hoisted(() => ({
  getLead: vi.fn<GetLead>(() => Promise.resolve({ id: "lead-from-server" })),
  getLeads: vi.fn<GetLeads>(() =>
    Promise.resolve({ items: [], nextCursor: null }),
  ),
  getLeadDueCount: vi.fn<GetLeadDueCount>(() => Promise.resolve({ count: 4 })),
  assignLeadStaff: vi.fn<AssignLeadStaff>(() =>
    Promise.resolve({ id: "lead-from-server" }),
  ),
}));

// The HTTP adapter's routes. Only the ones under test answer; the demo
// adapter and the injected stub never reach this module.
vi.mock("./leads.api", () => ({
  getLead: apiMocks.getLead,
  getLeads: apiMocks.getLeads,
  getLeadDueCount: apiMocks.getLeadDueCount,
  assignLeadStaff: apiMocks.assignLeadStaff,
  addLeadNote: vi.fn(),
  createLead: vi.fn(),
  deleteLead: vi.fn(),
  deleteLeadNote: vi.fn(),
  editLeadNote: vi.fn(),
  revertLeadStageChange: vi.fn(),
  searchLeadPersonas: vi.fn(),
  searchLeadStaff: vi.fn(),
  unassignLeadStaff: vi.fn(),
  updateLead: vi.fn(),
}));

const CAVE_ID = "demo-lead-cave-23";
const SCOPES: readonly SourceScope[] = ["demo", "live"];

beforeEach(() => {
  resetDemoLeads();
  apiMocks.getLead.mockClear();
  apiMocks.getLeads.mockClear();
  apiMocks.getLeadDueCount.mockClear();
  apiMocks.assignLeadStaff.mockClear();
});

describe("leadKeysFor", () => {
  it.each(SCOPES)("builds the %s keys byte for byte", (scope) => {
    const isDemoMode = scope === "demo";
    const keys = leadKeysFor(scope);
    expect(keys.list(EMPTY_LEAD_FILTERS)).toEqual(
      leadKeys.list(EMPTY_LEAD_FILTERS, isDemoMode),
    );
    expect(keys.detail(CAVE_ID)).toEqual(leadKeys.detail(CAVE_ID, isDemoMode));
    expect(keys.dueCount()).toEqual(leadKeys.dueCount(isDemoMode));
    expect(keys.personaSearch("vanda")).toEqual(
      leadKeys.personaSearch("vanda", isDemoMode),
    );
    expect(keys.staffSearch("marta")).toEqual(
      leadKeys.staffSearch("marta", isDemoMode),
    );
    expect([
      keys.root,
      keys.listRoot,
      keys.detailRoot,
      keys.dueCountRoot,
      keys.personaSearchRoot,
      keys.staffSearchRoot,
    ]).toEqual([
      leadKeys.root,
      leadKeys.listRoot,
      leadKeys.detailRoot,
      leadKeys.dueCountRoot,
      leadKeys.personaSearchRoot,
      leadKeys.staffSearchRoot,
    ]);
  });
});

describe("demo lead adapter", () => {
  const source = createDemoLeadSource();

  it("answers from the browser, so its reads never go stale", () => {
    expect(source.scope).toBe("demo");
    expect(source.capabilities.isServerKept).toBe(false);
  });

  it("reads what the demo store answers", async () => {
    expect(await source.readLead(CAVE_ID)).toEqual(demoGetLead(CAVE_ID));
    expect(await source.readLeads(EMPTY_LEAD_FILTERS, "any-cursor")).toEqual(
      demoListLeads(EMPTY_LEAD_FILTERS),
    );
    expect(await source.readDueCount()).toBe(demoLeadDueCount().count);
    expect(await source.searchStaff("")).toEqual(demoSearchLeadStaff(""));
  });

  it("writes through the demo store and answers the stored lead", async () => {
    const answer = await source.addNote(CAVE_ID, { body: "Call back Friday" });
    expect(answer.entries[0]).toMatchObject({
      kind: "note",
      body: "Call back Friday",
    });
    expect(answer).toEqual(demoGetLead(CAVE_ID));
  });
});

describe("HTTP lead adapter", () => {
  const source = createHttpLeadSource();

  it("reads from the server, so its reads go stale", () => {
    expect(source.scope).toBe("live");
    expect(source.capabilities.isServerKept).toBe(true);
  });

  it("forwards each read to its route with the signal", async () => {
    const controller = new AbortController();
    await source.readLead("lead-1", controller.signal);
    expect(apiMocks.getLead).toHaveBeenCalledWith("lead-1", controller.signal);
    await source.readLeads(EMPTY_LEAD_FILTERS, "cursor-2", controller.signal);
    expect(apiMocks.getLeads).toHaveBeenCalledWith(
      EMPTY_LEAD_FILTERS,
      "cursor-2",
      controller.signal,
    );
    expect(await source.readDueCount(controller.signal)).toBe(4);
    expect(apiMocks.getLeadDueCount).toHaveBeenCalledWith(controller.signal);
  });

  it("forwards a write to its route", async () => {
    await source.assignStaff("lead-1", { userId: "staff-1" });
    expect(apiMocks.assignLeadStaff).toHaveBeenCalledWith("lead-1", {
      userId: "staff-1",
    });
  });
});

describe("useLead through an injected lead source", () => {
  function stubSource(
    scope: SourceScope,
    isServerKept: boolean,
    lead: LeadDTO,
  ): { source: LeadSource; readLead: Mock<LeadSource["readLead"]> } {
    const readLead = vi.fn<LeadSource["readLead"]>(() => Promise.resolve(lead));
    const source = {
      scope,
      capabilities: { isServerKept },
      readLead,
    } as unknown as LeadSource;
    return { source, readLead };
  }

  // TestProviders forces demo mode, so a live stub also shows the injected
  // source winning over the demo flag.
  it.each([
    { scope: "demo" as const, isServerKept: false, staleTime: Infinity },
    { scope: "live" as const, isServerKept: true, staleTime: 30_000 },
  ])(
    "reads through a $scope stub with its stale time and key",
    async ({ scope, isServerKept, staleTime }) => {
      const lead = demoGetLead(CAVE_ID);
      const { source, readLead } = stubSource(scope, isServerKept, lead);
      const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });
      const wrapper = ({ children }: { children: ReactNode }) => (
        <TestProviders queryClient={queryClient}>
          <LeadWorkspaceProvider source={source}>
            {children}
          </LeadWorkspaceProvider>
        </TestProviders>
      );
      const { result } = renderHook(() => useLead(CAVE_ID), { wrapper });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual(lead);
      expect(readLead).toHaveBeenCalledWith(CAVE_ID, expect.any(AbortSignal));
      const query = queryClient.getQueryCache().find({
        queryKey: leadKeys.detail(CAVE_ID, scope === "demo"),
        exact: true,
      });
      expect(query?.observers[0]?.options.staleTime).toBe(staleTime);
    },
  );
});
