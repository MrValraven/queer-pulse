import { QueryClient } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../../../shared/i18n/types";
import { getLiving } from "../../livingCommunities.data";
import { communityReportToModReport } from "../communities.adapters";
import {
  actOnCommunityReport,
  dismissReport,
  getCommunityReports,
  type CommunityModActionInput,
  type CommunityReportDTO,
} from "../communities.api";
import {
  escalateCommunityBanEvasion,
  getCommunityBanEvasionEscalations,
  getCommunityBanEvasionFlags,
  type CommunityBanEvasionEscalationDTO,
} from "../communityBanEvasion.api";
import {
  decideCommunityBanRatification,
  getCommunityBanRatifications,
  type CommunityBanRatificationDTO,
  type CommunityBanRatificationListDTO,
} from "../communityBanRatifications.api";
import {
  getCommunityBans,
  liftCommunityBan,
  updateCommunityBan,
  type CommunityBanDTO,
  type CommunityBanListDTO,
} from "../communityBans.api";
import {
  getCommunityGovernanceLog,
  type CommunityGovernanceLogPageDTO,
} from "../communityGovernanceLog.api";
import type { CommunitySourceEnv } from "../communitySource";
import {
  getCommunitySupportOffers,
  respondToCommunitySupportOffer,
  type CommunitySupportOfferDTO,
  type CommunitySupportOfferListDTO,
} from "../communitySupportOffers.api";
import {
  COMMUNITY_GOVERNANCE_LOG_PAGE_SIZE,
  demoCommunityModeration,
  httpCommunityModeration,
} from "./moderation";

/**
 * The moderation slice of the communities port at its interface: what each
 * method answers in both adapters, for the cases the old demo branch and the
 * old live branch of each hook covered.
 */

vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  getCommunityReports: vi.fn(),
  actOnCommunityReport: vi.fn(),
  dismissReport: vi.fn(),
}));
vi.mock("../communityBans.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityBans.api")>()),
  getCommunityBans: vi.fn(),
  updateCommunityBan: vi.fn(),
  liftCommunityBan: vi.fn(),
}));
vi.mock("../communityBanRatifications.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../communityBanRatifications.api")
  >()),
  getCommunityBanRatifications: vi.fn(),
  decideCommunityBanRatification: vi.fn(),
}));
vi.mock("../communityBanEvasion.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityBanEvasion.api")>()),
  getCommunityBanEvasionFlags: vi.fn(),
  getCommunityBanEvasionEscalations: vi.fn(),
  escalateCommunityBanEvasion: vi.fn(),
}));
vi.mock("../communityGovernanceLog.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityGovernanceLog.api")>()),
  getCommunityGovernanceLog: vi.fn(),
}));
vi.mock("../communitySupportOffers.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communitySupportOffers.api")>()),
  getCommunitySupportOffers: vi.fn(),
  respondToCommunitySupportOffer: vi.fn(),
}));

const SLUG = "trans-hub";

const translateKey: TFunction = (key: string) => key;

function buildEnv(): CommunitySourceEnv {
  return {
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  };
}

const REPORT_ROW: CommunityReportDTO = {
  id: "report-1",
  subjectType: "post",
  subjectId: "post-1",
  reasonCode: "other",
  severity: "medium",
  status: "open",
  createdAt: "2026-12-01T10:00:00.000Z",
  slaDueAt: "2026-12-02T10:00:00.000Z",
  isOverdue: false,
  acknowledgement: "",
  content: null,
};

const MOD_ACTION: CommunityModActionInput = {
  action: "remove_content",
  reasonCode: "other",
  note: "off topic",
};

const BAN: CommunityBanDTO = {
  id: "ban-1",
  member: null,
  bannedBy: null,
  reason: null,
  expiresAt: null,
  isExpired: false,
  rule: null,
  createdAt: "2026-12-01T10:00:00.000Z",
  isPendingRatification: true,
  ratificationId: "hold-1",
};

const BAN_LIST: CommunityBanListDTO = {
  bans: [BAN],
  total: 1,
  rules: [{ index: 0, text: "Be kind" }],
  rulesVersion: 3,
};

const RATIFICATION: CommunityBanRatificationDTO = {
  id: "hold-1",
  member: null,
  memberName: "River",
  requestedBy: null,
  note: null,
  rule: null,
  interimAction: "ban_30_days",
  barExpiresAt: null,
  requestedAt: "2026-12-01T10:00:00.000Z",
  expiresAt: "2026-12-04T10:00:00.000Z",
  isExpired: false,
  isOwnProposal: false,
  status: "ratified",
  decidedBy: null,
  decidedAt: "2026-12-02T10:00:00.000Z",
  decisionNote: null,
};

const RATIFICATION_LIST: CommunityBanRatificationListDTO = {
  ratifications: [RATIFICATION],
  total: 1,
  windowHours: 72,
  fallbackDays: 30,
};

const ESCALATION: CommunityBanEvasionEscalationDTO = {
  id: "escalation-1",
  joinRequestId: "request-1",
  status: "open",
  createdAt: "2026-12-01T10:00:00.000Z",
  note: "please check this one",
};

const GOVERNANCE_PAGE: CommunityGovernanceLogPageDTO = {
  items: [],
  total: 0,
  page: 2,
  pageSize: COMMUNITY_GOVERNANCE_LOG_PAGE_SIZE,
};

const SUPPORT_OFFER: CommunitySupportOfferDTO = {
  id: "offer-1",
  options: [],
  note: null,
  status: "acknowledged",
  offeredBy: null,
  offeredByName: null,
  respondedBy: null,
  respondedAt: "2026-12-02T10:00:00.000Z",
  createdAt: "2026-12-01T10:00:00.000Z",
};

const SUPPORT_OFFER_LIST: CommunitySupportOfferListDTO = {
  offers: [SUPPORT_OFFER],
  openCount: 0,
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("httpCommunityModeration", () => {
  it("reads the reports and maps each row to a mod tools report", async () => {
    vi.mocked(getCommunityReports).mockResolvedValue([REPORT_ROW]);
    const source = httpCommunityModeration(buildEnv());
    await expect(source.readCommunityReports(SLUG)).resolves.toEqual([
      communityReportToModReport(REPORT_ROW),
    ]);
    expect(getCommunityReports).toHaveBeenCalledWith(SLUG);
    expect(source.communityReportsSnapshot(SLUG)).toBeUndefined();
  });

  it("acts on and dismisses a report through the moderation endpoint", async () => {
    vi.mocked(actOnCommunityReport).mockResolvedValue({
      id: "report-1",
      status: "resolved",
    });
    vi.mocked(dismissReport).mockResolvedValue({
      id: "report-1",
      status: "resolved",
    });
    const source = httpCommunityModeration(buildEnv());
    await expect(
      source.actOnCommunityReport("report-1", MOD_ACTION),
    ).resolves.toBeUndefined();
    expect(actOnCommunityReport).toHaveBeenCalledWith("report-1", MOD_ACTION);
    await expect(
      source.dismissCommunityReport("report-1"),
    ).resolves.toBeUndefined();
    expect(dismissReport).toHaveBeenCalledWith("report-1");
  });

  it("reads the bans and passes the revise and lift writes through", async () => {
    vi.mocked(getCommunityBans).mockResolvedValue(BAN_LIST);
    vi.mocked(updateCommunityBan).mockResolvedValue(BAN);
    vi.mocked(liftCommunityBan).mockResolvedValue({ ok: true });
    const source = httpCommunityModeration(buildEnv());
    await expect(source.readCommunityBans(SLUG)).resolves.toBe(BAN_LIST);
    expect(source.communityBansSnapshot(SLUG)).toBeUndefined();
    await expect(
      source.updateCommunityBan(SLUG, "river", { makePermanent: true }),
    ).resolves.toBe(BAN);
    expect(updateCommunityBan).toHaveBeenCalledWith(SLUG, "river", {
      makePermanent: true,
    });
    await expect(
      source.liftCommunityBan(SLUG, "river"),
    ).resolves.toBeUndefined();
    expect(liftCommunityBan).toHaveBeenCalledWith(SLUG, "river");
  });

  it("reads the ratification queue by status and passes the decision through", async () => {
    vi.mocked(getCommunityBanRatifications).mockResolvedValue(
      RATIFICATION_LIST,
    );
    vi.mocked(decideCommunityBanRatification).mockResolvedValue(RATIFICATION);
    const source = httpCommunityModeration(buildEnv());
    await expect(
      source.readCommunityBanRatifications(SLUG, "pending"),
    ).resolves.toBe(RATIFICATION_LIST);
    expect(getCommunityBanRatifications).toHaveBeenCalledWith(SLUG, "pending");
    await expect(
      source.decideCommunityBanRatification(SLUG, "hold-1", {
        decision: "ratify",
      }),
    ).resolves.toBe(RATIFICATION);
    expect(decideCommunityBanRatification).toHaveBeenCalledWith(
      SLUG,
      "hold-1",
      { decision: "ratify" },
    );
  });

  it("splits the ban evasion ids into calls of 60 and joins the answers", async () => {
    const joinRequestIds = Array.from(
      { length: 61 },
      (_unused, index) => `request-${index}`,
    );
    vi.mocked(getCommunityBanEvasionFlags).mockImplementation((_slug, chunk) =>
      Promise.resolve(
        chunk.map((joinRequestId) => ({
          joinRequestId,
          isMatchingBannedMember: false,
        })),
      ),
    );
    const abortController = new AbortController();
    const source = httpCommunityModeration(buildEnv());
    const flags = await source.readCommunityBanEvasionFlags(
      SLUG,
      joinRequestIds,
      abortController.signal,
    );
    expect(getCommunityBanEvasionFlags).toHaveBeenCalledTimes(2);
    expect(getCommunityBanEvasionFlags).toHaveBeenNthCalledWith(
      1,
      SLUG,
      joinRequestIds.slice(0, 60),
      abortController.signal,
    );
    expect(getCommunityBanEvasionFlags).toHaveBeenNthCalledWith(
      2,
      SLUG,
      joinRequestIds.slice(60),
      abortController.signal,
    );
    expect(flags.map((flag) => flag.joinRequestId)).toEqual(joinRequestIds);
  });

  it("reads the escalations and passes the escalate write through", async () => {
    vi.mocked(getCommunityBanEvasionEscalations).mockResolvedValue([
      ESCALATION,
    ]);
    vi.mocked(escalateCommunityBanEvasion).mockResolvedValue(ESCALATION);
    const abortController = new AbortController();
    const source = httpCommunityModeration(buildEnv());
    await expect(
      source.readCommunityBanEvasionEscalations(SLUG, abortController.signal),
    ).resolves.toEqual([ESCALATION]);
    expect(getCommunityBanEvasionEscalations).toHaveBeenCalledWith(
      SLUG,
      abortController.signal,
    );
    await expect(
      source.escalateCommunityBanEvasion(SLUG, "request-1", "check"),
    ).resolves.toBe(ESCALATION);
    expect(escalateCommunityBanEvasion).toHaveBeenCalledWith(
      SLUG,
      "request-1",
      "check",
    );
  });

  it("reads one page of the governance log with its filter", async () => {
    vi.mocked(getCommunityGovernanceLog).mockResolvedValue(GOVERNANCE_PAGE);
    const source = httpCommunityModeration(buildEnv());
    await expect(
      source.readCommunityGovernanceLog(SLUG, {
        page: 2,
        action: "member_banned",
      }),
    ).resolves.toBe(GOVERNANCE_PAGE);
    expect(getCommunityGovernanceLog).toHaveBeenCalledWith(SLUG, {
      page: 2,
      action: "member_banned",
    });
  });

  it("reads the support offers and sends the answer", async () => {
    vi.mocked(getCommunitySupportOffers).mockResolvedValue(SUPPORT_OFFER_LIST);
    vi.mocked(respondToCommunitySupportOffer).mockResolvedValue(SUPPORT_OFFER);
    const source = httpCommunityModeration(buildEnv());
    await expect(source.readCommunitySupportOffers(SLUG)).resolves.toBe(
      SUPPORT_OFFER_LIST,
    );
    await expect(
      source.respondToCommunitySupportOffer(SLUG, "offer-1", "acknowledged"),
    ).resolves.toBeUndefined();
    expect(respondToCommunitySupportOffer).toHaveBeenCalledWith(
      SLUG,
      "offer-1",
      "acknowledged",
    );
  });
});

describe("demoCommunityModeration", () => {
  it("answers the flagship's fixture reports in render, the same array each time", async () => {
    const source = demoCommunityModeration(buildEnv());
    const snapshot = source.communityReportsSnapshot(SLUG);
    expect(snapshot).toEqual(getLiving(SLUG)?.reports ?? []);
    expect(source.communityReportsSnapshot(SLUG)).toBe(snapshot);
    await expect(source.readCommunityReports(SLUG)).resolves.toBe(snapshot);
    expect(getCommunityReports).not.toHaveBeenCalled();
  });

  it("answers an empty report list for a slug with no fixture", () => {
    const source = demoCommunityModeration(buildEnv());
    expect(source.communityReportsSnapshot("no-such-community")).toEqual([]);
    expect(source.communityReportsSnapshot(undefined)).toEqual([]);
  });

  it("answers an empty ban list with the first rules version", async () => {
    const source = demoCommunityModeration(buildEnv());
    const emptyBanList: CommunityBanListDTO = {
      bans: [],
      total: 0,
      rules: [],
      rulesVersion: 1,
    };
    expect(source.communityBansSnapshot(SLUG)).toEqual(emptyBanList);
    await expect(source.readCommunityBans(SLUG)).resolves.toEqual(emptyBanList);
    expect(getCommunityBans).not.toHaveBeenCalled();
  });

  it("resolves every write locally with no request", async () => {
    const source = demoCommunityModeration(buildEnv());
    await expect(
      source.actOnCommunityReport("report-1", MOD_ACTION),
    ).resolves.toBeUndefined();
    await expect(
      source.dismissCommunityReport("report-1"),
    ).resolves.toBeUndefined();
    await expect(
      source.updateCommunityBan(SLUG, "river", { banDays: 7 }),
    ).resolves.toBeNull();
    await expect(
      source.liftCommunityBan(SLUG, "river"),
    ).resolves.toBeUndefined();
    await expect(
      source.decideCommunityBanRatification(SLUG, "hold-1", {
        decision: "decline",
      }),
    ).resolves.toBeNull();
    await expect(
      source.respondToCommunitySupportOffer(SLUG, "offer-1", "declined"),
    ).resolves.toBeUndefined();
    expect(actOnCommunityReport).not.toHaveBeenCalled();
    expect(dismissReport).not.toHaveBeenCalled();
    expect(updateCommunityBan).not.toHaveBeenCalled();
    expect(liftCommunityBan).not.toHaveBeenCalled();
    expect(decideCommunityBanRatification).not.toHaveBeenCalled();
    expect(respondToCommunitySupportOffer).not.toHaveBeenCalled();
  });

  it("answers an empty ratification queue carrying the server's window numbers", async () => {
    const source = demoCommunityModeration(buildEnv());
    await expect(
      source.readCommunityBanRatifications(SLUG, "pending"),
    ).resolves.toEqual({
      ratifications: [],
      total: 0,
      windowHours: 72,
      fallbackDays: 30,
    });
    expect(getCommunityBanRatifications).not.toHaveBeenCalled();
  });

  it("answers the fixture flags and leaves out an id it has no answer for", async () => {
    const source = demoCommunityModeration(buildEnv());
    await expect(
      source.readCommunityBanEvasionFlags(SLUG, [
        "hub-r1",
        "hub-r3",
        "no-fixture",
      ]),
    ).resolves.toEqual([
      { joinRequestId: "hub-r1", isMatchingBannedMember: false },
      { joinRequestId: "hub-r3", isMatchingBannedMember: true },
    ]);
    expect(getCommunityBanEvasionFlags).not.toHaveBeenCalled();
  });

  it("starts with no escalations and synthesizes one with the typed note", async () => {
    const source = demoCommunityModeration(buildEnv());
    await expect(
      source.readCommunityBanEvasionEscalations(SLUG),
    ).resolves.toEqual([]);
    const escalation = await source.escalateCommunityBanEvasion(
      SLUG,
      "hub-r3",
      "  please check  ",
    );
    expect(escalation).toMatchObject({
      id: "demo-escalation-hub-r3",
      joinRequestId: "hub-r3",
      status: "open",
      note: "please check",
    });
    expect(typeof escalation.createdAt).toBe("string");
    expect(escalateCommunityBanEvasion).not.toHaveBeenCalled();
  });

  it("answers an empty governance page that echoes the page asked for", async () => {
    const source = demoCommunityModeration(buildEnv());
    await expect(
      source.readCommunityGovernanceLog(SLUG, { page: 3, action: undefined }),
    ).resolves.toEqual({
      items: [],
      total: 0,
      page: 3,
      pageSize: COMMUNITY_GOVERNANCE_LOG_PAGE_SIZE,
    });
    expect(getCommunityGovernanceLog).not.toHaveBeenCalled();
  });

  it("starts the support offers from an empty list", async () => {
    const source = demoCommunityModeration(buildEnv());
    await expect(source.readCommunitySupportOffers(SLUG)).resolves.toEqual({
      offers: [],
      openCount: 0,
    });
    expect(getCommunitySupportOffers).not.toHaveBeenCalled();
  });
});
