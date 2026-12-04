import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import { TestProviders } from "../../../test/TestProviders";
import type {
  CommunitySource,
  CommunitySourceCapabilities,
} from "../api/communitySource";
import { createHttpCommunitySource } from "../api/communitySource.http";
import { CommunitySourceProvider } from "../api/useCommunitySource";
import type { CommunityRole } from "../membership.types";
import { useGivingTab } from "./useGivingTab";

/**
 * The Support tab's gate reads the communities port: who may edit follows
 * `isOwnerEditorOpenToModerators`, and when a stale `?tab=giving` drops
 * follows `isServerKept`. The tests run with the demo flag on (vitest forces
 * it), so a live adapter injected through the seam's provider shows that the
 * port alone decides.
 */

const translateKey: TFunction = (key: string) => key;
const SLUG = "club";

function newQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
}

/** The live adapter with some capabilities swapped. */
function liveSourceWith(
  capabilities: Partial<CommunitySourceCapabilities>,
): CommunitySource {
  const liveSource = createHttpCommunitySource({
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  });
  return {
    ...liveSource,
    capabilities: { ...liveSource.capabilities, ...capabilities },
  };
}

function renderGivingTab(
  source: CommunitySource,
  role: CommunityRole | null,
  queryClient: QueryClient = newQueryClient(),
) {
  return renderHook(
    () => ({
      tab: useGivingTab({
        role,
        givingMethodCount: 0,
        living: { slug: SLUG, isArchived: false },
      }),
      search: useLocation().search,
    }),
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <TestProviders
          queryClient={queryClient}
          initialEntries={[`/communities/${SLUG}?tab=giving`]}
        >
          <CommunitySourceProvider source={source}>
            {children}
          </CommunitySourceProvider>
        </TestProviders>
      ),
    },
  );
}

/** A detail read that never answers, so the detail query stays in flight. */
function clientWithDetailInFlight(): QueryClient {
  const queryClient = newQueryClient();
  void queryClient.prefetchQuery({
    queryKey: ["community", SLUG, "en", false],
    queryFn: () => new Promise<never>(() => {}),
  });
  return queryClient;
}

describe("useGivingTab", () => {
  it("lets a moderator edit when the port opens owner editors to moderators", () => {
    const { result } = renderGivingTab(
      liveSourceWith({ isOwnerEditorOpenToModerators: true }),
      "mod",
    );
    expect(result.current.tab.canEditGiving).toBe(true);
    expect(result.current.tab.isGivingVisible).toBe(true);
  });

  it("keeps a moderator out when the port keeps owner editors to owners", () => {
    const { result } = renderGivingTab(liveSourceWith({}), "mod");
    expect(result.current.tab.canEditGiving).toBe(false);
  });

  it("lets the owner edit whatever the port says", () => {
    const { result } = renderGivingTab(liveSourceWith({}), "owner");
    expect(result.current.tab.canEditGiving).toBe(true);
  });

  it("keeps a hidden tab's param while a server kept detail is in flight", () => {
    const { result } = renderGivingTab(
      liveSourceWith({}),
      null,
      clientWithDetailInFlight(),
    );
    expect(result.current.tab.isGivingVisible).toBe(false);
    expect(result.current.search).toBe("?tab=giving");
  });

  it("drops a hidden tab's param at once when the port is not server kept", async () => {
    const { result } = renderGivingTab(
      liveSourceWith({ isServerKept: false }),
      null,
      clientWithDetailInFlight(),
    );
    await waitFor(() => expect(result.current.search).toBe(""));
  });
});
