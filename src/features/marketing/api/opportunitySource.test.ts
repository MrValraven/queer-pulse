import { QueryClient } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { memberRefToPerson, type MemberRefDTO } from "../../../shared/api/refs";
import { formatDate } from "../../../shared/lib/date";
import { CAUSES } from "../causes.data";
import { VOLUNTEER_APPLICANTS_DEMO } from "../volunteerApplicants.data";
import { DEMO_POSTER_OPPORTUNITY_SLUG } from "../volunteerDemoPoster";
import { getOpportunity as getMockOpportunity } from "../volunteerLookup";
import { VOLUNTEER_OPPORTUNITIES } from "../volunteerOpportunities";
import { VOLUNTEER_TEAM_INVITES_DEMO } from "../volunteerTeamInvites.data";
import { opportunityKeys } from "./opportunityKeys";
import type { OpportunitySourceEnv } from "./opportunitySource";
import { createDemoOpportunitySource } from "./opportunitySource.demo";
import { createHttpOpportunitySource } from "./opportunitySource.http";
import * as volunteeringApi from "./volunteering.api";
import { signupToRow, type SignupRow } from "./volunteering.adapters";
import type {
  Cause,
  CreateOpportunityDto,
  OpportunityDetailDTO,
  VolunteerSignupDTO,
  VolunteerTeamInviteDTO,
} from "./volunteering.api";

vi.mock("./volunteering.api");

function newEnv(): OpportunitySourceEnv {
  return {
    queryClient: new QueryClient({
      defaultOptions: { queries: { retry: false } },
    }),
  };
}

/** Every cause at zero with the given counts laid over it, the shape the
 *  facets' `cause` group always has. */
function causeCounts(counts: Partial<Record<Cause, number>>) {
  const zeroCounts = Object.fromEntries(
    CAUSES.map((definition) => [definition.value, 0]),
  ) as Record<Cause, number>;
  return { ...zeroCounts, ...counts };
}

/** Resolves to whether the promise settled once the pending microtasks ran,
 *  without moving any timer. */
async function hasSettled(promise: Promise<unknown>): Promise<boolean> {
  let isSettled = false;
  void promise.then(() => {
    isSettled = true;
  });
  for (let tick = 0; tick < 10; tick += 1) await Promise.resolve();
  return isSettled;
}

describe("demo opportunity source reads", () => {
  it("names its scope and capabilities", () => {
    const source = createDemoOpportunitySource(newEnv());
    expect(source.scope).toBe("demo");
    expect(source.capabilities).toEqual({
      isServerReconciled: false,
      hasPosterRecords: false,
      hasSampleMemberPhotos: true,
    });
  });

  describe("readOpportunity", () => {
    it("reads the demo poster's opportunity with the review and edit flags", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const result = await source.readOpportunity(DEMO_POSTER_OPPORTUNITY_SLUG);
      expect(result).toEqual({
        opportunity: getMockOpportunity(DEMO_POSTER_OPPORTUNITY_SLUG),
        spotsFilled: 18,
        spotsTotal: 24,
        isFull: false,
        status: "open",
        canReviewApplicants: true,
        canEditOpportunity: true,
        poster: null,
        mySignup: false,
        hasTeam: true,
        myTeamStatus: null,
        pendingTeam: [],
      });
    });

    it("reads another registry opportunity without the poster flags", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const result = await source.readOpportunity("housing-advocate");
      expect(result).toEqual({
        opportunity: getMockOpportunity("housing-advocate"),
        spotsFilled: 7,
        spotsTotal: 10,
        isFull: false,
        status: "open",
        canReviewApplicants: false,
        canEditOpportunity: false,
        poster: null,
        mySignup: false,
        hasTeam: true,
        myTeamStatus: null,
        pendingTeam: [],
      });
    });

    it("answers an unknown slug with no opportunity and nothing full", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const result = await source.readOpportunity("no-such-opportunity");
      expect(result).toEqual({
        opportunity: undefined,
        spotsFilled: 0,
        spotsTotal: 0,
        isFull: false,
        status: "open",
        canReviewApplicants: false,
        canEditOpportunity: false,
        poster: null,
        mySignup: false,
        hasTeam: false,
        myTeamStatus: null,
        pendingTeam: [],
      });
    });
  });

  describe("readOpportunitiesPage", () => {
    it("answers the whole registry as one page with unfiltered facets", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const page = await source.readOpportunitiesPage({}, 1);
      expect(page.items).toBe(VOLUNTEER_OPPORTUNITIES);
      expect(page.total).toBe(9);
      expect(page.page).toBe(1);
      expect(page.facets).toEqual({
        commit: { low: 6, medium: 3 },
        cause: causeCounts({
          rights: 1,
          migration: 1,
          health: 1,
          trans_care: 2,
          mental_health: 1,
          youth: 1,
          education: 1,
          housing: 1,
          arts: 3,
          community_events: 4,
          sport: 1,
          fundraising: 1,
        }),
        allCauses: 9,
      });
    });

    it("lifts the cause filter from the cause counts only", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const page = await source.readOpportunitiesPage({ cause: "arts" }, 1);
      // The page itself ignores the filter, as the demo board always has.
      expect(page.items).toBe(VOLUNTEER_OPPORTUNITIES);
      expect(page.total).toBe(9);
      expect(page.facets?.commit).toEqual({ low: 2, medium: 1 });
      expect(page.facets?.cause).toEqual(
        causeCounts({
          rights: 1,
          migration: 1,
          health: 1,
          trans_care: 2,
          mental_health: 1,
          youth: 1,
          education: 1,
          housing: 1,
          arts: 3,
          community_events: 4,
          sport: 1,
          fundraising: 1,
        }),
      );
      expect(page.facets?.allCauses).toBe(9);
    });

    it("lifts the commit filter from the commit counts only", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const page = await source.readOpportunitiesPage({ commit: "medium" }, 1);
      expect(page.facets).toEqual({
        commit: { low: 6, medium: 3 },
        cause: causeCounts({
          health: 1,
          trans_care: 1,
          mental_health: 1,
          youth: 1,
          education: 1,
          arts: 1,
          community_events: 1,
        }),
        allCauses: 3,
      });
    });
  });
});

describe("demo opportunity source community tab, roster and writes", () => {
  describe("readCommunityOpportunities", () => {
    it("keeps the registry entries attributed to the community", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const page = await source.readCommunityOpportunities("queer-runners");
      expect(page.opportunities.map((entry) => entry.slug)).toEqual([
        "runners-route-marshal",
      ]);
      expect(page.total).toBe(1);
    });

    it("answers an empty tab for a community with no entries", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const page = await source.readCommunityOpportunities("no-such-community");
      expect(page).toEqual({ opportunities: [], total: 0 });
    });

    it("drops the entries whose spots are all taken", async () => {
      const template = getMockOpportunity("runners-route-marshal")!;
      const openEntry = {
        ...template,
        slug: "open-entry",
        spotsFilled: "3 / 8",
      };
      const fullEntry = {
        ...template,
        slug: "full-entry",
        spotsFilled: "8 / 8",
      };
      vi.doMock("../volunteerOpportunities", () => ({
        VOLUNTEER_OPPORTUNITIES: [openEntry, fullEntry],
      }));
      try {
        const source = createDemoOpportunitySource(newEnv());
        const page = await source.readCommunityOpportunities("queer-runners");
        expect(page.opportunities.map((entry) => entry.slug)).toEqual([
          "open-entry",
        ]);
        expect(page.total).toBe(1);
      } finally {
        vi.doUnmock("../volunteerOpportunities");
      }
    });
  });

  describe("readSignups", () => {
    it("serves the static deck for the demo poster's opportunity", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const rows = await source.readSignups(DEMO_POSTER_OPPORTUNITY_SLUG);
      expect(rows).toEqual(VOLUNTEER_APPLICANTS_DEMO.map(signupToRow));
    });

    it("serves an empty roster for every other slug", async () => {
      const source = createDemoOpportunitySource(newEnv());
      expect(await source.readSignups("housing-advocate")).toEqual([]);
      expect(await source.readSignups(undefined)).toEqual([]);
    });
  });

  describe("writes", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-09-01T12:00:00.000Z"));
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    it("keeps each write's beat", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const beats: Array<[() => Promise<unknown>, number]> = [
        [() => source.createOpportunity({} as CreateOpportunityDto), 650],
        [() => source.updateOpportunity("housing-advocate", {}), 500],
        [() => source.signUp("housing-advocate", undefined), 700],
        [
          () =>
            source.completeSignup(DEMO_POSTER_OPPORTUNITY_SLUG, "x", {
              attended: true,
              hours: 1,
            }),
          500,
        ],
      ];
      for (const [write, delayMs] of beats) {
        const pending = write();
        await vi.advanceTimersByTimeAsync(delayMs - 1);
        expect(await hasSettled(pending)).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        expect(await hasSettled(pending)).toBe(true);
      }
    });

    it("answers create with no slug", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const pending = source.createOpportunity({} as CreateOpportunityDto);
      await vi.advanceTimersByTimeAsync(650);
      expect(await pending).toEqual({});
    });

    it("resolves close, withdraw and decide at once", async () => {
      const source = createDemoOpportunitySource(newEnv());
      const closing = source.closeOpportunity("housing-advocate");
      const withdrawing = source.withdrawSignup("housing-advocate");
      expect(await hasSettled(closing)).toBe(true);
      expect(await hasSettled(withdrawing)).toBe(true);
      expect(
        await hasSettled(
          source.decideSignup(DEMO_POSTER_OPPORTUNITY_SLUG, "x", "accepted"),
        ),
      ).toBe(true);
    });

    it("patches the confirmed row in the cached roster after its beat", async () => {
      const env = newEnv();
      const source = createDemoOpportunitySource(env);
      const rosterKey = opportunityKeys.signups(
        DEMO_POSTER_OPPORTUNITY_SLUG,
        true,
      );
      const rows = VOLUNTEER_APPLICANTS_DEMO.map(signupToRow);
      env.queryClient.setQueryData<SignupRow[]>(rosterKey, rows);
      const confirmedRow = rows.find((row) => row.isAwaitingCompletion)!;

      const pending = source.completeSignup(
        DEMO_POSTER_OPPORTUNITY_SLUG,
        confirmedRow.id,
        { attended: true, hours: 3 },
      );
      await vi.advanceTimersByTimeAsync(499);
      expect(env.queryClient.getQueryData(rosterKey)).toBe(rows);
      await vi.advanceTimersByTimeAsync(1);
      await pending;

      const expectedCompletedWhen = formatDate(
        new Date("2026-09-01T12:00:00.000Z"),
        undefined,
        { day: "numeric", month: "short" },
      );
      expect(env.queryClient.getQueryData(rosterKey)).toEqual(
        rows.map((row) =>
          row.id === confirmedRow.id
            ? {
                ...row,
                attended: true,
                hoursContributed: 3,
                completedWhen: expectedCompletedWhen,
                isAwaitingCompletion: false,
              }
            : row,
        ),
      );
    });

    it("records no hours for a no-show", async () => {
      const env = newEnv();
      const source = createDemoOpportunitySource(env);
      const rosterKey = opportunityKeys.signups(
        DEMO_POSTER_OPPORTUNITY_SLUG,
        true,
      );
      const rows = VOLUNTEER_APPLICANTS_DEMO.map(signupToRow);
      env.queryClient.setQueryData<SignupRow[]>(rosterKey, rows);
      const confirmedRow = rows.find((row) => row.isAwaitingCompletion)!;

      const pending = source.completeSignup(
        DEMO_POSTER_OPPORTUNITY_SLUG,
        confirmedRow.id,
        { attended: false, hours: 3 },
      );
      await vi.advanceTimersByTimeAsync(500);
      await pending;

      const patchedRow = env.queryClient
        .getQueryData<SignupRow[]>(rosterKey)
        ?.find((row) => row.id === confirmedRow.id);
      expect(patchedRow?.attended).toBe(false);
      expect(patchedRow?.hoursContributed).toBe(0);
    });

    it("drops the answered invite from the cached demo list", async () => {
      const env = newEnv();
      const source = createDemoOpportunitySource(env);
      const invitesKey = opportunityKeys.teamInvites(true);
      env.queryClient.setQueryData<VolunteerTeamInviteDTO[]>(
        invitesKey,
        VOLUNTEER_TEAM_INVITES_DEMO,
      );

      await source.answerTeam("housing-advocate", "accept");

      expect(env.queryClient.getQueryData(invitesKey)).toEqual(
        VOLUNTEER_TEAM_INVITES_DEMO.filter(
          (invite) => invite.slug !== "housing-advocate",
        ),
      );
    });
  });
});

const POSTER_REF: MemberRefDTO = {
  slug: "rowan-silva",
  firstName: "Rowan",
  lastName: "Silva",
  avatarUrl: null,
};

const INVITED_REF: MemberRefDTO = {
  slug: "jules-almeida",
  firstName: "Jules",
  lastName: "Almeida",
  avatarUrl: null,
};

function detailDto(
  overrides: Partial<OpportunityDetailDTO> = {},
): OpportunityDetailDTO {
  const detail: OpportunityDetailDTO = {
    slug: "live-opportunity",
    org: "Live Org",
    partner: null,
    community: null,
    role: "Tabling volunteer",
    causes: ["rights"],
    commit: "low",
    time: "2h",
    location: "Lisbon",
    skills: [],
    desc: "Help at the table.",
    spotsTotal: 10,
    spotsFilled: 4,
    spotsPct: 40,
    status: "open",
    createdAt: "2026-08-01T00:00:00.000Z",
    why: [],
    tasks: [],
    commitments: [],
    goodFor: [],
    teamIntro: null,
    team: [],
    applyRole: "Tabling volunteer",
    poster: POSTER_REF,
    canReviewApplicants: false,
    canEditOpportunity: false,
    mySignup: false,
  };
  return { ...detail, ...overrides };
}

describe("live opportunity source", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("names its scope and capabilities", () => {
    const source = createHttpOpportunitySource(newEnv());
    expect(source.scope).toBe("live");
    expect(source.capabilities).toEqual({
      isServerReconciled: true,
      hasPosterRecords: true,
      hasSampleMemberPhotos: false,
    });
  });

  describe("readOpportunity", () => {
    it("maps the detail through the adapters with the viewer flags", async () => {
      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({
          canReviewApplicants: true,
          canEditOpportunity: true,
          mySignup: true,
          hasTeam: true,
          myTeamStatus: "accepted",
          status: "closed",
        }),
      );
      const source = createHttpOpportunitySource(newEnv());
      const result = await source.readOpportunity("live-opportunity");

      expect(volunteeringApi.getOpportunity).toHaveBeenCalledWith(
        "live-opportunity",
      );
      expect(result.opportunity?.slug).toBe("live-opportunity");
      expect(result.opportunity?.spotsFilled).toBe("4 / 10");
      expect(result).toMatchObject({
        spotsFilled: 4,
        spotsTotal: 10,
        isFull: false,
        status: "closed",
        canReviewApplicants: true,
        canEditOpportunity: true,
        poster: memberRefToPerson(POSTER_REF),
        mySignup: true,
        hasTeam: true,
        myTeamStatus: "accepted",
        pendingTeam: [],
      });
    });

    it("reports full once the filled count reaches the total", async () => {
      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({ spotsFilled: 10, spotsTotal: 10 }),
      );
      const source = createHttpOpportunitySource(newEnv());
      expect((await source.readOpportunity("live-opportunity")).isFull).toBe(
        true,
      );
    });

    it("falls back to the team and team intro without a hasTeam field", async () => {
      const source = createHttpOpportunitySource(newEnv());

      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({ teamIntro: "Meet the crew" }),
      );
      expect((await source.readOpportunity("live-opportunity")).hasTeam).toBe(
        true,
      );

      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({ team: [INVITED_REF] }),
      );
      expect((await source.readOpportunity("live-opportunity")).hasTeam).toBe(
        true,
      );

      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(detailDto());
      expect((await source.readOpportunity("live-opportunity")).hasTeam).toBe(
        false,
      );

      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({ hasTeam: false, teamIntro: "Meet the crew" }),
      );
      expect((await source.readOpportunity("live-opportunity")).hasTeam).toBe(
        false,
      );
    });

    it("defaults myTeamStatus to null and a missing poster to null", async () => {
      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({ poster: null }),
      );
      const source = createHttpOpportunitySource(newEnv());
      const result = await source.readOpportunity("live-opportunity");
      expect(result.myTeamStatus).toBeNull();
      expect(result.poster).toBeNull();
    });

    it("names the pending team and drops a missing member", async () => {
      vi.mocked(volunteeringApi.getOpportunity).mockResolvedValue(
        detailDto({
          pendingTeam: [INVITED_REF, null as unknown as MemberRefDTO],
        }),
      );
      const source = createHttpOpportunitySource(newEnv());
      const result = await source.readOpportunity("live-opportunity");
      expect(result.pendingTeam).toEqual([memberRefToPerson(INVITED_REF)]);
    });
  });

  it("maps a board page and passes the filter and page through", async () => {
    vi.mocked(volunteeringApi.getOpportunities).mockResolvedValue({
      items: [detailDto()],
      total: 21,
      page: 2,
      pageSize: 20,
      facets: undefined,
    });
    const source = createHttpOpportunitySource(newEnv());
    const page = await source.readOpportunitiesPage({ cause: "arts" }, 2);

    expect(volunteeringApi.getOpportunities).toHaveBeenCalledWith({
      cause: "arts",
      page: 2,
    });
    expect(page.items.map((item) => item.slug)).toEqual(["live-opportunity"]);
    expect(page.total).toBe(21);
    expect(page.page).toBe(2);
    expect(page.facets).toBeUndefined();
  });

  it("maps a community's tab", async () => {
    vi.mocked(volunteeringApi.getCommunityOpportunities).mockResolvedValue({
      items: [detailDto()],
      total: 5,
    });
    const source = createHttpOpportunitySource(newEnv());
    const page = await source.readCommunityOpportunities("queer-runners");

    expect(volunteeringApi.getCommunityOpportunities).toHaveBeenCalledWith(
      "queer-runners",
    );
    expect(page.opportunities.map((item) => item.slug)).toEqual([
      "live-opportunity",
    ]);
    expect(page.total).toBe(5);
  });

  describe("readSignups", () => {
    it("answers an empty roster without a slug and calls nothing", async () => {
      const source = createHttpOpportunitySource(newEnv());
      expect(await source.readSignups(undefined)).toEqual([]);
      expect(volunteeringApi.getSignups).not.toHaveBeenCalled();
    });

    it("maps each signup into a roster row", async () => {
      const signups: VolunteerSignupDTO[] = VOLUNTEER_APPLICANTS_DEMO;
      vi.mocked(volunteeringApi.getSignups).mockResolvedValue(signups);
      const source = createHttpOpportunitySource(newEnv());
      expect(await source.readSignups("live-opportunity")).toEqual(
        signups.map(signupToRow),
      );
    });
  });

  it("sends each team answer to its own endpoint", async () => {
    const source = createHttpOpportunitySource(newEnv());
    await source.answerTeam("live-opportunity", "accept");
    await source.answerTeam("live-opportunity", "decline");
    await source.answerTeam("live-opportunity", "leave");
    expect(volunteeringApi.acceptTeamInvite).toHaveBeenCalledWith(
      "live-opportunity",
    );
    expect(volunteeringApi.declineTeamInvite).toHaveBeenCalledWith(
      "live-opportunity",
    );
    expect(volunteeringApi.leaveTeam).toHaveBeenCalledWith("live-opportunity");
  });
});
