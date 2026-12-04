import {
  QueryClient,
  QueryClientProvider,
  type InfiniteData,
} from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type {
  AcceptCinemaSubmissionBody,
  AdminCinemaAccessRequest,
  AdminCinemaAccessRequestPage,
  AdminCinemaSubmissionsQuery,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import {
  cinemaAdminKeys,
  cinemaAdminKeysFor,
} from "../../api/cinemaAdmin.keys";
import {
  demoGetAdminCinemaCollections,
  demoGetAdminCinemaOpenCalls,
} from "../demo/cinemaAdminDemoCuration";
import {
  demoGetAdminCinemaAccessRequests,
  demoGetAdminCinemaSubmission,
  demoGetAdminCinemaSubmissions,
  demoGetAdminMemberCinemaAccess,
} from "../demo/cinemaAdminDemoQueues";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { useGrantAdminMemberCinemaAccess } from "../hooks/useAdminMemberCinemaAccess";
import { createDemoCinemaAdminAccessPort } from "./access.demo";
import { createHttpCinemaAdminAccessPort } from "./access.http";
import type { CinemaAdminSource } from "./cinemaAdminSource";
import { createDemoCinemaAdminCurationPort } from "./curation.demo";
import { createHttpCinemaAdminCurationPort } from "./curation.http";
import { createDemoCinemaAdminQueuesPort } from "./queues.demo";
import { createHttpCinemaAdminQueuesPort } from "./queues.http";
import { CinemaAdminWorkspaceProvider } from "./useCinemaAdminWorkspace";

const api = vi.hoisted(() => ({
  getProgramme: vi.fn<(before: string | null) => Promise<unknown>>(),
  reorder: vi.fn<(body: unknown) => Promise<unknown>>(),
  deleteOpenCall: vi.fn<(openCallId: string) => Promise<unknown>>(),
  accept: vi.fn<(submissionId: string, body: unknown) => Promise<unknown>>(),
  playback: vi.fn<(submissionId: string) => Promise<unknown>>(),
  getMemberAccess: vi.fn<(memberId: string) => Promise<unknown>>(),
  grantRequest: vi.fn<(requestId: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../api/cinemaAdminCuration.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../api/cinemaAdminCuration.api")
  >()),
  getAdminCinemaProgramme: (before: string | null) => api.getProgramme(before),
  reorderAdminCinemaCollections: (body: unknown) => api.reorder(body),
  deleteAdminCinemaOpenCall: (openCallId: string) =>
    api.deleteOpenCall(openCallId),
}));
vi.mock("../../api/cinemaAdminSubmissions.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../api/cinemaAdminSubmissions.api")
  >()),
  acceptAdminCinemaSubmission: (submissionId: string, body: unknown) =>
    api.accept(submissionId, body),
  createAdminCinemaSubmissionPlayback: (submissionId: string) =>
    api.playback(submissionId),
}));
vi.mock("../../api/cinemaAdminAccess.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/cinemaAdminAccess.api")>()),
  getAdminMemberCinemaAccess: (memberId: string) =>
    api.getMemberAccess(memberId),
  grantAdminCinemaAccessRequest: (requestId: string) =>
    api.grantRequest(requestId),
}));

const SLOW_TIDES_ID = "demo-collection-slow-tides";
const CINDERBLOCK_ID = "demo-submission-cinderblock-summer";
const RECEIVED_QUERY: AdminCinemaSubmissionsQuery = {
  status: "received",
  page: 1,
};

describe("cinemaAdminKeysFor on the curation, queue and access keys", () => {
  it.each([
    ["demo", true],
    ["live", false],
  ] as const)("matches cinemaAdminKeys for the %s scope", (scope, isDemo) => {
    const keys = cinemaAdminKeysFor(scope);
    expect(keys.collections()).toEqual(cinemaAdminKeys.collections(isDemo));
    expect(keys.programme()).toEqual(cinemaAdminKeys.programme(isDemo));
    expect(keys.openCalls()).toEqual(cinemaAdminKeys.openCalls(isDemo));
    expect(keys.submissionsAll()).toEqual(
      cinemaAdminKeys.submissionsAll(isDemo),
    );
    expect(keys.submissions(RECEIVED_QUERY)).toEqual(
      cinemaAdminKeys.submissions(isDemo, RECEIVED_QUERY),
    );
    expect(keys.submission(CINDERBLOCK_ID)).toEqual(
      cinemaAdminKeys.submission(isDemo, CINDERBLOCK_ID),
    );
    expect(keys.accessRequests()).toEqual(
      cinemaAdminKeys.accessRequests(isDemo),
    );
    expect(keys.memberAccess("sofia")).toEqual(
      cinemaAdminKeys.memberAccess(isDemo, "sofia"),
    );
  });
});

describe("the demo curation, queue and access adapters", () => {
  beforeEach(() => {
    resetCinemaAdminDemoStateForTests();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("answers curation reads with what the demo store answers", async () => {
    const port = createDemoCinemaAdminCurationPort();
    await expect(port.readCollections()).resolves.toEqual(
      demoGetAdminCinemaCollections(),
    );
    await expect(port.readOpenCalls()).resolves.toEqual(
      demoGetAdminCinemaOpenCalls(),
    );
  });

  it("writes a collection into the demo store without the write pause", async () => {
    vi.useFakeTimers();
    const port = createDemoCinemaAdminCurationPort();
    const answer = await port.unpublishCollection(SLOW_TIDES_ID);
    expect(answer.status).toBe("draft");
    expect(
      demoGetAdminCinemaCollections().find((row) => row.id === SLOW_TIDES_ID),
    ).toEqual(answer);
  });

  it("answers queue reads with what the demo store answers", async () => {
    const port = createDemoCinemaAdminQueuesPort();
    await expect(port.readSubmissions(RECEIVED_QUERY)).resolves.toEqual(
      demoGetAdminCinemaSubmissions(RECEIVED_QUERY),
    );
    await expect(port.readSubmission(CINDERBLOCK_ID)).resolves.toEqual(
      demoGetAdminCinemaSubmission(CINDERBLOCK_ID),
    );
  });

  it("writes a submission decision into the demo store without the write pause", async () => {
    vi.useFakeTimers();
    const port = createDemoCinemaAdminQueuesPort();
    const answer = await port.setSubmissionStatus(CINDERBLOCK_ID, {
      status: "in_review",
    });
    expect(answer.status).toBe("in_review");
    expect(answer).toEqual(demoGetAdminCinemaSubmission(CINDERBLOCK_ID));
  });

  it("answers access reads with what the demo store answers", async () => {
    const port = createDemoCinemaAdminAccessPort();
    await expect(port.readAccessRequests(null)).resolves.toEqual(
      demoGetAdminCinemaAccessRequests(null),
    );
    await expect(port.readMemberAccess("sofia")).resolves.toEqual(
      demoGetAdminMemberCinemaAccess("sofia"),
    );
  });

  it("grants a waiting request in the demo store without the write pause", async () => {
    vi.useFakeTimers();
    const port = createDemoCinemaAdminAccessPort();
    const [firstRequest] = demoGetAdminCinemaAccessRequests(null).items;
    if (firstRequest === undefined)
      throw new Error("The demo Waiting list has no request to grant.");
    const grant = await port.grantAccessRequest(firstRequest.id);
    expect(grant).toEqual(
      demoGetAdminMemberCinemaAccess(firstRequest.member.id),
    );
    expect(
      demoGetAdminCinemaAccessRequests(null).items.map((row) => row.id),
    ).not.toContain(firstRequest.id);
  });
});

describe("the HTTP curation, queue and access adapters", () => {
  beforeEach(() => {
    for (const mock of Object.values(api)) mock.mockReset();
  });

  it("forwards each curation call to the staff curation API", async () => {
    const port = createHttpCinemaAdminCurationPort();
    api.getProgramme.mockResolvedValue([]);
    api.reorder.mockResolvedValue([]);
    api.deleteOpenCall.mockResolvedValue(undefined);
    await port.readProgramme("2026-11-02");
    expect(api.getProgramme).toHaveBeenCalledWith("2026-11-02");
    await port.reorderCollections({ collectionIds: ["a", "b"] });
    expect(api.reorder).toHaveBeenCalledWith({ collectionIds: ["a", "b"] });
    await port.deleteOpenCall("open-call-1");
    expect(api.deleteOpenCall).toHaveBeenCalledWith("open-call-1");
  });

  it("forwards each queue call to the staff submissions API", async () => {
    const port = createHttpCinemaAdminQueuesPort();
    const submission = { id: "submission-1" };
    const session = { isPreview: true };
    api.accept.mockResolvedValue(submission);
    api.playback.mockResolvedValue(session);
    const body: AcceptCinemaSubmissionBody = { createDraftTitle: false };
    await expect(port.acceptSubmission("submission-1", body)).resolves.toBe(
      submission,
    );
    expect(api.accept).toHaveBeenCalledWith("submission-1", body);
    await expect(port.createSubmissionPlayback("submission-1")).resolves.toBe(
      session,
    );
    expect(api.playback).toHaveBeenCalledWith("submission-1");
  });

  it("forwards each access call and reads an empty member answer as null", async () => {
    const port = createHttpCinemaAdminAccessPort();
    api.getMemberAccess.mockResolvedValue(undefined);
    await expect(port.readMemberAccess("member-1")).resolves.toBeNull();
    expect(api.getMemberAccess).toHaveBeenCalledWith("member-1");
    const grant = { userId: "member-1" };
    api.getMemberAccess.mockResolvedValue(grant);
    await expect(port.readMemberAccess("member-1")).resolves.toBe(grant);
    api.grantRequest.mockResolvedValue(grant);
    await expect(port.grantAccessRequest("request-1")).resolves.toBe(grant);
    expect(api.grantRequest).toHaveBeenCalledWith("request-1");
  });
});

describe("the member grant follow-up through the workspace", () => {
  const MEMBER_ID = "member-1";
  const GRANT: CinemaAccessGrant = {
    userId: MEMBER_ID,
    grantedAt: "2026-11-30T10:00:00.000Z",
    grantedBy: { id: "staff", displayName: "Sofia" },
  };
  const requestOf = (requestId: string, memberId: string) =>
    ({
      id: requestId,
      member: {
        id: memberId,
        slug: memberId,
        displayName: memberId,
        avatarUrl: null,
      },
      requestedAt: "2026-11-01T09:00:00.000Z",
      isFromInvite: false,
    }) satisfies AdminCinemaAccessRequest;
  const SEEDED_PAGES: InfiniteData<AdminCinemaAccessRequestPage> = {
    pages: [
      {
        items: [
          requestOf("request-1", MEMBER_ID),
          requestOf("request-2", "member-2"),
        ],
        nextCursor: null,
        totalCount: 2,
      },
    ],
    pageParams: [null],
  };
  // The scope stays live in both, so one key shows the follow-up track the
  // capability alone.
  const accessRequestsKey = cinemaAdminKeys.accessRequests(false);

  function renderGrant(isServerKept: boolean) {
    const source = {
      scope: "live",
      capabilities: { isServerKept, hasStreamingPlayback: isServerKept },
      grantMemberAccess: vi.fn(() => Promise.resolve(GRANT)),
    } as unknown as CinemaAdminSource;
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    client.setQueryData(accessRequestsKey, SEEDED_PAGES);
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>
        <CinemaAdminWorkspaceProvider source={source}>
          {children}
        </CinemaAdminWorkspaceProvider>
      </QueryClientProvider>
    );
    const { result } = renderHook(() => useGrantAdminMemberCinemaAccess(), {
      wrapper,
    });
    return { client, result };
  }

  it("drops the member's Waiting rows itself when the store is not server kept", async () => {
    const { client, result } = renderGrant(false);
    await act(() => result.current.mutateAsync({ memberId: MEMBER_ID }));
    const pages =
      client.getQueryData<InfiniteData<AdminCinemaAccessRequestPage>>(
        accessRequestsKey,
      );
    expect(pages?.pages[0]?.items.map((row) => row.id)).toEqual(["request-2"]);
    expect(pages?.pages[0]?.totalCount).toBe(1);
    expect(client.getQueryState(accessRequestsKey)?.isInvalidated).toBe(false);
    expect(
      client.getQueryData(cinemaAdminKeys.memberAccess(false, MEMBER_ID)),
    ).toEqual(GRANT);
  });

  it("reads the Waiting list again when the store is server kept", async () => {
    const { client, result } = renderGrant(true);
    await act(() => result.current.mutateAsync({ memberId: MEMBER_ID }));
    expect(client.getQueryState(accessRequestsKey)?.isInvalidated).toBe(true);
    expect(client.getQueryData(accessRequestsKey)).toEqual(SEEDED_PAGES);
    expect(
      client.getQueryData(cinemaAdminKeys.memberAccess(false, MEMBER_ID)),
    ).toEqual(GRANT);
  });
});
