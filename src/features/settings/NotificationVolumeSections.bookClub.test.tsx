import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import type { Membership } from "../communities/membership.types";
import { CommunityVolumeSection } from "./NotificationVolumeSections";

const MEMBERSHIPS: Record<string, Membership> = {
  "sunday-readers": {
    role: "member",
    joinedAt: "March 2026",
    name: "Sunday Readers",
    kind: "book_club",
  },
  "sunrise-swim": {
    role: "member",
    joinedAt: "March 2026",
    name: "Sunrise Swim",
    kind: "community",
  },
};

vi.mock("../communities/api/useMyCommunities", () => ({
  useMyCommunities: () => MEMBERSHIPS,
}));

vi.mock("../communities/api/useCommunityPreferences", () => ({
  useCommunityPreferences: () => ({ notificationLevel: "announcements" }),
  useSetCommunityNotificationLevel: () => ({ mutate: vi.fn() }),
}));

describe("CommunityVolumeSection with book clubs", () => {
  it("lists a book club in notification volume with its tag", async () => {
    render(
      <TestProviders>
        <CommunityVolumeSection />
      </TestProviders>,
    );
    await awaitCatalog("settings", "communities");
    expect(screen.getByText("Sunday Readers · Book club")).toBeInTheDocument();
    expect(screen.getByText("Sunrise Swim")).toBeInTheDocument();
    expect(screen.queryByText("Sunrise Swim · Book club")).toBeNull();
  });
});
