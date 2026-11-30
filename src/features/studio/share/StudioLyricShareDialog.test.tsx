import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import type { StoryShare } from "../../../shared/storyShare/useStoryShare";
import { studioLyricTarget } from "./studioLinkTarget";
import { StudioLyricShareDialog } from "./StudioLyricShareDialog";
import { studioLyricLineOf } from "./studioShareLyricModel";

const TRACK_TITLE = "Kitchen tapes";

const mocks = vi.hoisted(() => ({
  track: null as object | null,
  prepare: vi.fn(),
  subjects: [] as unknown[],
}));

vi.mock("./LazyStudioShareCard", () => ({
  LazyStudioShareCard: () => <div data-testid="studio-card" />,
}));
vi.mock("./useStudioShareRules", () => ({
  useStudioShareRules: () => ({
    canSendToOthers: true,
    ownPersonaName: null,
  }),
}));
vi.mock("../api/useStudioTrack", () => ({
  useStudioTrack: () => ({ track: mocks.track, loadState: "ready" }),
}));
vi.mock("../../../shared/storyShare/StoryShareDialog", () => ({
  StoryShareDialog: () => null,
}));
// This mock re-implements the "shown" rule: the tests prove the dialog wiring,
// and the real eligibility is covered by the story/ tests.
vi.mock("./story/useStudioStoryShare", () => ({
  useStudioStoryShare: (
    subject: {
      kind: "lyric";
      track: Parameters<typeof studioLyricLineOf>[0];
      lineIndex: number;
    } | null,
  ): StoryShare => {
    mocks.subjects.push(subject);
    const isShown =
      subject !== null &&
      studioLyricLineOf(subject.track, subject.lineIndex, false).state ===
        "shown";
    return {
      menuItem: isShown
        ? {
            key: "instagramStory",
            icon: null,
            label: "Instagram story",
            onSelect: () => {},
          }
        : null,
      prepare: mocks.prepare,
      preview: {} as StoryShare["preview"],
    };
  },
}));

function trackWith(overrides: Record<string, unknown> = {}) {
  return {
    id: "t1",
    title: TRACK_TITLE,
    isExplicit: false,
    contentWarnings: [],
    syncedLyrics: [{ ms: 1000, text: "we sang until the lights came on" }],
    ...overrides,
  };
}

function renderDialog(lineIndex = 0) {
  return render(
    <TestProviders>
      <StudioLyricShareDialog
        target={studioLyricTarget("t1", lineIndex, 1000)}
        title={TRACK_TITLE}
        onClose={() => {}}
      />
    </TestProviders>,
  );
}

beforeEach(() => {
  mocks.track = trackWith();
  mocks.prepare.mockClear();
  mocks.subjects = [];
});

describe("StudioLyricShareDialog story option", () => {
  it("offers Instagram story for a shown line and prepares it on open", async () => {
    renderDialog();
    expect(
      await screen.findByRole("button", { name: "Instagram story" }),
    ).toBeInTheDocument();
    expect(mocks.prepare).toHaveBeenCalled();
    expect(mocks.subjects.at(-1)).toMatchObject({
      kind: "lyric",
      lineIndex: 0,
    });
  });

  it("leaves the option out for a line behind a content warning", async () => {
    mocks.track = trackWith({ contentWarnings: ["violence"] });
    renderDialog();
    await screen.findByRole("list", { name: "Ways to share this lyric" });
    expect(
      screen.queryByRole("button", { name: "Instagram story" }),
    ).not.toBeInTheDocument();
    expect(mocks.prepare).not.toHaveBeenCalled();
  });

  it("leaves the option out while the track has not loaded", async () => {
    mocks.track = null;
    renderDialog();
    await screen.findByRole("list", { name: "Ways to share this lyric" });
    expect(mocks.subjects.at(-1)).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Instagram story" }),
    ).not.toBeInTheDocument();
  });
});
