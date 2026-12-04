import { QueryClient } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../shared/i18n/types";
import { TestProviders } from "../../test/TestProviders";
import type { CommunitySource } from "../communities/api/communitySource";
import { createHttpCommunitySource } from "../communities/api/communitySource.http";
import { CommunitySourceProvider } from "../communities/api/useCommunitySource";
import type { ModRequest } from "../communities/community.model";
import { memberProfiles } from "../members/data/memberProfiles";
import { RequestsTabRow } from "./RequestsTabRow";

/**
 * The admin mod panel's request row takes the applicant's photo from the
 * communities seam (R3-17 neighbour). Vitest forces the demo flag on, so a
 * live adapter injected through the seam's provider shows that the seam alone
 * decides: before, the row read `useDemoMode` and filled in the demo registry
 * photo whatever the seam said.
 */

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

/** A demo registry member who has a photo, so the demo lookup would find it. */
const [registrySlugWithPhoto] =
  Object.entries(memberProfiles).find(([, profile]) =>
    Boolean(profile.photo),
  ) ?? [];

describe("RequestsTabRow", () => {
  it("shows initials for an applicant without an avatar when the seam is live", () => {
    expect(registrySlugWithPhoto).toBeDefined();
    const request: ModRequest = {
      id: "request-1",
      person: {
        initials: "RA",
        name: "Registry Applicant",
        tint: "plum",
        slug: registrySlugWithPhoto,
      },
    };

    const { container } = render(
      <TestProviders>
        <CommunitySourceProvider source={liveSource()}>
          <RequestsTabRow
            request={request}
            isBusy={false}
            onApprove={vi.fn()}
            onDecline={vi.fn()}
          />
        </CommunitySourceProvider>
      </TestProviders>,
    );

    expect(container.querySelector("img")).toBeNull();
  });
});
