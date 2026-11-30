import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { StudioTrackMenu } from "./player/ui/StudioTrackMenu";
import { StudioPlaylistOwnerMenu } from "./StudioPlaylistOwnerMenu";
import { StudioReleaseOverflow } from "./StudioReleaseOverflow";
import {
  StudioFoldedShareItemsContext,
  type StudioFoldedShare,
} from "./useStudioFoldedShareItem";

const OWNER_ROLE = "owner" as const;

function renderInApp(children: ReactNode) {
  return render(
    <TestProviders>
      <MotionProvider>{children}</MotionProvider>
    </TestProviders>,
  );
}

function foldedShareWith(onOpen: () => void): StudioFoldedShare {
  return {
    target: {
      kind: "release",
      id: "demo-release",
      startAtSeconds: null,
      name: "Night Bus",
    },
    title: "Night Bus",
    onOpen,
  };
}

describe("a folded Share's onOpen", () => {
  it("runs when the release's More actions menu opens", async () => {
    const user = userEvent.setup();
    const prepare = vi.fn();
    renderInApp(
      <StudioReleaseOverflow
        href="/studio/album?id=demo-release"
        share={foldedShareWith(prepare)}
      />,
    );
    await awaitCatalog("studio", "messages");

    expect(prepare).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "More actions" }));
    expect(prepare).toHaveBeenCalledTimes(1);
  });

  it("runs when the playlist owner's menu opens", async () => {
    const user = userEvent.setup();
    const prepare = vi.fn();
    renderInApp(
      <StudioPlaylistOwnerMenu
        role={OWNER_ROLE}
        onAction={() => undefined}
        share={{
          ...foldedShareWith(prepare),
          target: {
            kind: "playlist",
            id: "demo-playlist",
            startAtSeconds: null,
            name: "Sunday dishes",
          },
        }}
      />,
    );
    await awaitCatalog("studio", "messages");

    await user.click(screen.getByRole("button", { name: "Playlist actions" }));
    expect(prepare).toHaveBeenCalledTimes(1);
  });

  it("runs when the track hero's menu opens with the Share folded in", async () => {
    const user = userEvent.setup();
    const prepare = vi.fn();
    renderInApp(
      <StudioFoldedShareItemsContext value={{ items: [], onOpen: prepare }}>
        <StudioTrackMenu
          track={{
            id: "demo-track",
            title: "Chosen Family",
            href: "/studio/track?id=demo-track",
            hasAudio: true,
            isExplicit: false,
          }}
        />
      </StudioFoldedShareItemsContext>,
    );
    await awaitCatalog("studio", "messages");

    await user.click(
      screen.getByRole("button", { name: "More actions for Chosen Family" }),
    );
    expect(prepare).toHaveBeenCalledTimes(1);
  });
});
