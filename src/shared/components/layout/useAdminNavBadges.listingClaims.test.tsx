import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../../app/routeMap";
import { useAdminNavBadges } from "./useAdminNavBadges";

interface ListingClaimsOptions {
  isEnabled?: boolean;
}

interface BadgeTestMocks {
  role: "member" | "moderator" | "admin";
  staffRoles: string[];
  claimsOptions: ListingClaimsOptions[];
  closedRoutes: string[];
}

const mocks: BadgeTestMocks = vi.hoisted(() => ({
  role: "member",
  staffRoles: [],
  claimsOptions: [],
  closedRoutes: [],
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ role: mocks.role }),
}));
// The real gate, plus a way to close chosen routes to every viewer, so a case
// can show the claims badge follows the gate's answer for the route.
vi.mock("../../../app/authGate", async (importOriginal) => {
  const actualAuthGate =
    await importOriginal<typeof import("../../../app/authGate")>();
  return {
    ...actualAuthGate,
    useCanOpenRoute: (
      role: Parameters<typeof actualAuthGate.useCanOpenRoute>[0],
    ) => {
      const canOpenRealRoute = actualAuthGate.useCanOpenRoute(role);
      return (href: string) =>
        !mocks.closedRoutes.includes(href) && canOpenRealRoute(href);
    },
  };
});
vi.mock("../../../features/auth/api/useMyStaffRoles", () => ({
  useMyStaffRoles: () => mocks.staffRoles,
}));

// The other queues are not under test; each stands in as an empty queue.
vi.mock("../../../features/admin/api/useAdminOverview", () => ({
  useAdminOverview: () => ({ data: undefined }),
}));
vi.mock("../../../features/admin/api/useModReports", () => ({
  useModReports: () => ({ data: undefined }),
}));
vi.mock("../../../features/admin/api/useJoinRequests", () => ({
  useJoinRequests: () => ({ data: undefined }),
}));
vi.mock("../../../features/marketing/api/usePartnerApplications", () => ({
  usePartnerApplications: () => ({ data: undefined }),
}));
vi.mock("../../../features/admin/api/useAdminVerifications", () => ({
  useVerificationRequests: () => ({ counts: {} }),
}));
vi.mock("../../../features/admin/api/useAdminHousingCoops", () => ({
  useAdminJoinRequests: () => ({ total: 0 }),
}));
vi.mock("../../../features/admin/leads/api/useLeadDueCount", () => ({
  useLeadDueCount: () => ({ data: 0, isError: false }),
}));
vi.mock(
  "../../../features/admin/culturalProduction/api/useCulturalTaskDueCount",
  () => ({
    useCulturalTaskDueCount: () => ({ data: 0, isError: false }),
  }),
);
vi.mock("../../../features/admin/api/useListingClaims", () => ({
  useListingClaims: (options: ListingClaimsOptions) => {
    mocks.claimsOptions.push(options);
    return { total: 0, isError: false, isFetchNextPageError: false };
  },
}));

function setup() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { wrapper };
}

/** Whether the listing-claims query was enabled on the hook's latest render. */
function isClaimsQueryEnabled(viewer: {
  role: BadgeTestMocks["role"];
  staffRoles: string[];
}): boolean | undefined {
  mocks.role = viewer.role;
  mocks.staffRoles = viewer.staffRoles;
  const { wrapper } = setup();
  renderHook(() => useAdminNavBadges(), { wrapper });
  return mocks.claimsOptions.at(-1)?.isEnabled;
}

beforeEach(() => {
  mocks.role = "member";
  mocks.staffRoles = [];
  mocks.claimsOptions = [];
  mocks.closedRoutes = [];
});

describe("useAdminNavBadges listing claims", () => {
  // The first four cases pin the gate's answers for /admin/listings: they pass
  // before the fix too. The last case is the one that fails before it, because
  // the old rule read claims for every moderator whatever the gate said.
  it("counts claims for a moderator, whom the route gate opens /admin/listings to", () => {
    expect(isClaimsQueryEnabled({ role: "moderator", staffRoles: [] })).toBe(
      true,
    );
  });

  it("counts claims for a member holding directory_moderator", () => {
    expect(
      isClaimsQueryEnabled({
        role: "member",
        staffRoles: ["directory_moderator"],
      }),
    ).toBe(true);
  });

  it("asks nothing for a member without the grant", () => {
    expect(isClaimsQueryEnabled({ role: "member", staffRoles: [] })).toBe(
      false,
    );
  });

  it("asks nothing for a member holding a grant that does not open /admin/listings", () => {
    expect(
      isClaimsQueryEnabled({
        role: "member",
        staffRoles: ["resource_curator"],
      }),
    ).toBe(false);
  });

  it("asks nothing for a moderator when the route gate closes /admin/listings", () => {
    mocks.closedRoutes = [routes.adminListings];
    expect(isClaimsQueryEnabled({ role: "moderator", staffRoles: [] })).toBe(
      false,
    );
  });
});
