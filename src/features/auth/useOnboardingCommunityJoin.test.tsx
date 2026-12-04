import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunityMembershipContextValue } from "../../app/providers/useCommunityMembership";
import type { TFunction } from "../../shared/i18n/types";
import { communityKeysFor } from "../communities/api/communityQueryKeys";
import type {
  CommunitySource,
  CommunitySourceEnv,
} from "../communities/api/communitySource";
import { createDemoCommunitySource } from "../communities/api/communitySource.demo";
import { createHttpCommunitySource } from "../communities/api/communitySource.http";
import type { Community } from "../homepage/data/types";
import { useOnboardingCommunityJoin } from "./useOnboardingCommunityJoin";

/**
 * The onboarding card's join logic reads every demo or live branch off the
 * communities seam: the status seed through `isJoined` and
 * `hasPendingJoinRequest`, the tier through `accessTierOf`, the rules through
 * the rules snapshot and the scoped rules key. Both adapters seed and decide
 * as they did before the move.
 */

/** A flagship whose living fixture is public while its registry card asks
 *  people to request a place. */
const TIER_MISMATCH_SLUG = "rainbow-arts";
const JOINED_SLUG = "queer-runners";
const REQUESTED_SLUG = "trans-hub";

const mocks = vi.hoisted(() => ({
  source: { current: undefined } as { current: unknown },
  joinMutateAsync: vi.fn<(payload: object) => Promise<unknown>>(),
  membershipJoin: vi.fn<(slug: string) => void>(),
}));

vi.mock("../communities/api/useCommunitySource", () => ({
  useCommunitySource: () => mocks.source.current,
}));
vi.mock("../../app/providers/authContext", () => ({
  useAuth: () => ({ user: null }),
}));
vi.mock("../../app/providers/useCommunityMembership", () => ({
  useCommunityMembership: () => ({
    join: mocks.membershipJoin,
    leave: () => {},
  }),
}));
vi.mock("../communities/api/useCommunityJoin", () => ({
  useCommunityRules: () => ({ hasRules: false, refetch: () => {} }),
  useJoinCommunityWithRules: () => ({
    isPending: false,
    mutateAsync: mocks.joinMutateAsync,
  }),
}));
vi.mock("../communities/api/useCommunityMutations", () => ({
  useLeaveCommunity: () => ({
    isPending: false,
    mutateAsync: () => Promise.resolve(null),
  }),
}));

const translateKey: TFunction = (key: string) => key;

function buildMembershipStub(): CommunityMembershipContextValue {
  return {
    memberships: {},
    pendingRequests: [REQUESTED_SLUG],
    isMember: (slug) => slug === JOINED_SLUG,
    hasRequested: (slug) => slug === REQUESTED_SLUG,
    roleIn: () => null,
    join: () => {},
    requestToJoin: () => {},
    withdrawRequest: () => {},
    createOwned: () => {},
    leave: () => {},
  };
}

function buildEnv(queryClient: QueryClient): CommunitySourceEnv {
  return {
    queryClient,
    t: translateKey,
    language: "en",
    session: {
      membership: buildMembershipStub(),
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  };
}

function cardFor(slug: string, patch: Partial<Community> = {}): Community {
  return {
    href: "#",
    type: "social",
    typeLabel: "Social",
    name: "A community",
    description: "A place",
    count: "12 members",
    joinLabel: "Join",
    slug,
    ...patch,
  };
}

function renderJoin(
  community: Community,
  createSource: (env: CommunitySourceEnv) => CommunitySource,
  queryClient = new QueryClient(),
) {
  mocks.source.current = createSource(buildEnv(queryClient));
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return renderHook(() => useOnboardingCommunityJoin(community), { wrapper });
}

/** The status a freshly mounted card starts in. */
function seededStatus(
  community: Community,
  createSource: (env: CommunitySourceEnv) => CommunitySource,
) {
  return renderJoin(community, createSource).result.current.status;
}

beforeEach(() => {
  mocks.joinMutateAsync.mockReset();
  mocks.membershipJoin.mockReset();
});

describe("useOnboardingCommunityJoin status seed", () => {
  it("demo seeds joined and requested from the session store", () => {
    expect(seededStatus(cardFor(JOINED_SLUG), createDemoCommunitySource)).toBe(
      "joined",
    );
    expect(
      seededStatus(cardFor(REQUESTED_SLUG), createDemoCommunitySource),
    ).toBe("requested");
    expect(
      seededStatus(
        cardFor("nobody-joined-this", { myRole: "member" }),
        createDemoCommunitySource,
      ),
    ).toBe("idle");
  });

  it("live seeds joined from the card's own role and never from the session store", () => {
    expect(
      seededStatus(
        cardFor("lisbon-runners", { myRole: "member" }),
        createHttpCommunitySource,
      ),
    ).toBe("joined");
    expect(seededStatus(cardFor(JOINED_SLUG), createHttpCommunitySource)).toBe(
      "idle",
    );
    expect(
      seededStatus(cardFor(REQUESTED_SLUG), createHttpCommunitySource),
    ).toBe("idle");
  });
});

describe("useOnboardingCommunityJoin tier and rules", () => {
  it("demo reads the living fixture's public tier and joins in one tap", async () => {
    mocks.joinMutateAsync.mockResolvedValue(null);
    const { result } = renderJoin(
      cardFor(TIER_MISMATCH_SLUG, { accessTier: "request" }),
      createDemoCommunitySource,
    );

    await act(() => result.current.handleTap());

    expect(result.current.isWizardOpen).toBe(false);
    expect(mocks.joinMutateAsync).toHaveBeenCalledTimes(1);
    // A local join reaches no server, so the session store takes it.
    expect(mocks.membershipJoin).toHaveBeenCalledWith(TIER_MISMATCH_SLUG);
    expect(result.current.status).toBe("joined");
  });

  it("live trusts the card's tier and opens the wizard for a request card", async () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(
      communityKeysFor("live").rules(TIER_MISMATCH_SLUG),
      { rules: [], rulesVersion: 1, rulesAcceptedVersion: null },
    );
    const { result } = renderJoin(
      cardFor(TIER_MISMATCH_SLUG, { accessTier: "request" }),
      createHttpCommunitySource,
      queryClient,
    );

    await act(() => result.current.handleTap());

    expect(result.current.isWizardOpen).toBe(true);
    expect(mocks.joinMutateAsync).not.toHaveBeenCalled();
  });

  it("live opens the wizard until the rules read has landed under the live key", async () => {
    const { result } = renderJoin(
      cardFor("lisbon-runners", { accessTier: "public" }),
      createHttpCommunitySource,
    );

    await act(() => result.current.handleTap());

    expect(result.current.isWizardOpen).toBe(true);
    expect(mocks.joinMutateAsync).not.toHaveBeenCalled();
  });

  it("live joins a public card in one tap once its empty rules are cached", async () => {
    mocks.joinMutateAsync.mockResolvedValue({ outcome: "joined" });
    const queryClient = new QueryClient();
    queryClient.setQueryData(communityKeysFor("live").rules("lisbon-runners"), {
      rules: [],
      rulesVersion: 1,
      rulesAcceptedVersion: null,
    });
    const { result } = renderJoin(
      cardFor("lisbon-runners", { accessTier: "public" }),
      createHttpCommunitySource,
      queryClient,
    );

    await act(() => result.current.handleTap());

    expect(result.current.isWizardOpen).toBe(false);
    expect(mocks.joinMutateAsync).toHaveBeenCalledTimes(1);
    // The server keeps the join, so the session store stays untouched.
    expect(mocks.membershipJoin).not.toHaveBeenCalled();
    expect(result.current.status).toBe("joined");
  });
});
