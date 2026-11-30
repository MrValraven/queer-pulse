import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../shared/api/client";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { SettingsPane } from "./AdminCommunitySettings";
import type { Community } from "./adminCommunities.data";

const refusalLine = /Book clubs can't be featured on the communities hub/;

// The moderators row and the override zone run their own queries, which this
// file has no reason to exercise.
vi.mock("./AdminCommunityModerators", () => ({ ModeratorsRow: () => null }));
vi.mock("./AdminCommunityOverrides", () => ({
  AdminOverridesZone: () => null,
}));

// The mutation boundary is mocked so a test decides how the server answers.
let mutationError: Error | null = null;
const mutateSpy = vi.fn();
vi.mock("./api/useUpdateAdminCommunity", () => ({
  useUpdateAdminCommunity: () => ({
    isPending: false,
    mutate: (
      variables: unknown,
      callbacks: {
        onSuccess?: () => void;
        onError?: (error: Error) => void;
      },
    ) => {
      mutateSpy(variables);
      if (mutationError) callbacks.onError?.(mutationError);
      else callbacks.onSuccess?.();
    },
  }),
}));

beforeEach(() => {
  mutationError = null;
  mutateSpy.mockClear();
});

function makeCommunity(overrides: Partial<Community>): Community {
  return {
    slug: "sapphic-readers",
    name: "Sapphic Readers",
    kind: "community",
    initials: "SR",
    tone: "jade",
    tag: "Books",
    description: "A test community.",
    requiresSecondVouch: false,
    autoFreezeOnReports: false,
    isFeatured: false,
    members: "100",
    activity: "Steady",
    activePercent: 50,
    reports: 0,
    resolvedPercent: 100,
    health: 90,
    founded: "Jan 2024",
    spark: [3, 5],
    breakdown: [80, 100, null, 90],
    join: "",
    code: "",
    visibility: "public",
    support: false,
    moderators: [],
    queue: [],
    ...overrides,
  };
}

async function renderSettings(community: Community) {
  render(
    <TestProviders>
      <SettingsPane community={community} />
    </TestProviders>,
  );
  await awaitCatalog("admin", "communities");
}

describe("AdminCommunitySettings on a book club", () => {
  it("holds the featured toggle on a book club", async () => {
    await renderSettings(makeCommunity({ kind: "book_club" }));
    const featuredToggle = screen.getByRole("switch", {
      name: "Featured on Discover",
    });
    expect(featuredToggle).toBeDisabled();
    expect(screen.getByText(refusalLine)).toBeInTheDocument();
  });

  it("leaves the featured toggle available on a community", async () => {
    await renderSettings(makeCommunity({ kind: "community" }));
    expect(
      screen.getByRole("switch", { name: "Featured on Discover" }),
    ).toBeEnabled();
    expect(screen.queryByText(refusalLine)).not.toBeInTheDocument();
  });

  it("names the featured refusal from the server", async () => {
    mutationError = new ApiError(409, "Conflict", {
      code: "book_club_cannot_be_featured",
    });
    const user = userEvent.setup();
    await renderSettings(makeCommunity({ kind: "community" }));
    await user.click(
      screen.getByRole("switch", { name: "Featured on Discover" }),
    );
    const toastLine = await screen.findByText(refusalLine);
    expect(toastLine.closest('[role="alert"]')).not.toBeNull();
  });
});
