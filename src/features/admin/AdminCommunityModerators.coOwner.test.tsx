import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../shared/api/client";
import { TestProviders } from "../../test/TestProviders";
import { ModeratorsRow } from "./AdminCommunityModerators";
import { COMMUNITIES, type Community } from "./adminCommunities.data";

const mocks = vi.hoisted(() => ({
  removeAdminCommunityModerator: vi.fn(),
}));

vi.mock("./api/adminCommunities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./api/adminCommunities.api")>()),
  removeAdminCommunityModerator: mocks.removeAdminCommunityModerator,
}));
vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => {
  const original =
    await importOriginal<
      typeof import("../../app/providers/DemoModeProvider")
    >();
  return {
    ...original,
    useDemoMode: () => ({ ...original.useDemoMode(), demoMode: false }),
  };
});

beforeEach(() => {
  mocks.removeAdminCommunityModerator.mockReset();
});

function renderModeratorsRow(moderators: Community["moderators"]) {
  const community: Community = { ...COMMUNITIES[0]!, moderators };
  return render(
    <TestProviders>
      <ModeratorsRow community={community} />
    </TestProviders>,
  );
}

const CO_OWNER: Community["moderators"][number] = {
  initials: "MC",
  name: "Mara Costa",
  pronouns: "",
  tone: "plum",
  role: "Co-owner since Jun 2024",
  memberId: "user-co-owner",
  slug: "mara-costa",
  isOwner: false,
  isCoOwner: true,
};

const PLAIN_MODERATOR: Community["moderators"][number] = {
  initials: "SA",
  name: "Sofia Almeida",
  pronouns: "",
  tone: "jade",
  role: "Moderator since Jun 2024",
  memberId: "user-moderator",
  slug: "sofia-almeida",
  isOwner: false,
  isCoOwner: false,
};

describe("ModeratorsRow with a co-owner seat", () => {
  it("labels a co-owner with its seat and offers no demote control", async () => {
    renderModeratorsRow([CO_OWNER, PLAIN_MODERATOR]);

    expect(await screen.findByText("Co-owner")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Remove Mara Costa" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Remove Sofia Almeida" }),
    ).toBeInTheDocument();
  });

  it("names the co-owner seat as the reason when the demote is refused", async () => {
    mocks.removeAdminCommunityModerator.mockRejectedValue(
      new ApiError(400, "Bad Request", {
        code: "COMMUNITY_CO_OWNER_NOT_MODERATOR",
      }),
    );
    renderModeratorsRow([PLAIN_MODERATOR]);

    await userEvent.click(
      await screen.findByRole("button", { name: "Remove Sofia Almeida" }),
    );

    expect(
      await screen.findByText(
        "Sofia Almeida is a co-owner of this community, so they are not on the moderator list and cannot be removed from it here.",
      ),
    ).toBeInTheDocument();
  });
});
