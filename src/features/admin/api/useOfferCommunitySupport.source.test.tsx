import { QueryClient } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import { TestProviders } from "../../../test/TestProviders";
import { COMMUNITY_SUPPORT_OPTIONS } from "../../communities/api/communitySupportOffers.api";
import type { CommunitySupportOfferDTO } from "../../communities/api/communitySupportOffers.api";
import type { CommunitySource } from "../../communities/api/communitySource";
import { createHttpCommunitySource } from "../../communities/api/communitySource.http";
import { communityKeysFor } from "../../communities/api/communityQueryKeys";
import { CommunitySourceProvider } from "../../communities/api/useCommunitySource";
import * as adminCommunitySupportApi from "./adminCommunitySupport.api";
import { useOfferCommunitySupport } from "./useOfferCommunitySupport";

/**
 * The support offer write takes its mode from the communities seam, the same
 * one the community's Mod tools pane reads (R3-17 neighbour). Vitest forces the
 * demo flag on, so a live adapter injected through the seam's provider shows
 * that the seam alone decides: before, the hook read `useDemoMode` and stayed
 * on the demo path whatever the seam said.
 */

const SLUG = "club";
const translateKey: TFunction = (key: string) => key;

function liveSource(): CommunitySource {
  return createHttpCommunitySource({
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
}

const SENT_OFFER: CommunitySupportOfferDTO = {
  id: "offer-1",
  options: [COMMUNITY_SUPPORT_OPTIONS[0]],
  note: null,
  status: "new",
  offeredBy: null,
  offeredByName: null,
  respondedBy: null,
  respondedAt: null,
  createdAt: "2026-12-04T10:00:00Z",
};

describe("useOfferCommunitySupport", () => {
  it("sends the offer to the server and refreshes the live key when the seam is live", async () => {
    const sendSpy = vi
      .spyOn(adminCommunitySupportApi, "offerCommunitySupport")
      .mockResolvedValue(SENT_OFFER);
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const source = liveSource();

    const { result } = renderHook(() => useOfferCommunitySupport(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <TestProviders queryClient={queryClient}>
          <CommunitySourceProvider source={source}>
            {children}
          </CommunitySourceProvider>
        </TestProviders>
      ),
    });

    act(() => {
      result.current.mutate({
        slug: SLUG,
        options: [COMMUNITY_SUPPORT_OPTIONS[0]],
      });
    });

    await waitFor(() => expect(sendSpy).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(invalidateSpy).toHaveBeenCalledWith({
        queryKey: communityKeysFor(source.scope).supportOffers(SLUG),
      }),
    );
  });
});
