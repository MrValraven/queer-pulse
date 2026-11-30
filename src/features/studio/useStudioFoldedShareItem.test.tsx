import type { ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { isStudioMenuSubmenu } from "./kit/studioMenuTypes";
import {
  useStudioFoldedShareItems,
  type StudioFoldedShare,
} from "./useStudioFoldedShareItem";

const wrapper = ({ children }: { children: ReactNode }) => (
  <TestProviders>{children}</TestProviders>
);

const storySelect = vi.fn();

const SHARE: StudioFoldedShare = {
  target: { kind: "release", id: "demo-release", startAtSeconds: null },
  title: "Night Bus",
  story: {
    key: "instagramStory",
    icon: <span />,
    label: "Instagram story",
    onSelect: storySelect,
  },
};

describe("useStudioFoldedShareItems", () => {
  it("folds every way to share into one Share submenu item", async () => {
    const { result } = renderHook(() => useStudioFoldedShareItems(SHARE), {
      wrapper,
    });
    await awaitCatalog("studio", "messages");

    expect(result.current.items).toHaveLength(1);
    const [shareItem] = result.current.items;
    expect(shareItem).toMatchObject({
      id: "share",
      type: "submenu",
      label: "Share",
    });
    if (!shareItem || !isStudioMenuSubmenu(shareItem))
      throw new Error("Expected the folded Share to be a submenu item");
    const ids = shareItem.items.map((item) => item.id);
    expect(ids).toContain("share-whatsApp");
    expect(ids).toContain("share-copyLink");
    expect(ids.indexOf("share-instagramStory")).toBe(
      ids.indexOf("share-whatsApp") + 1,
    );
  });

  it("hands the story item's own handler to the submenu", async () => {
    const { result } = renderHook(() => useStudioFoldedShareItems(SHARE), {
      wrapper,
    });
    await awaitCatalog("studio", "messages");

    const [shareItem] = result.current.items;
    const story =
      shareItem && isStudioMenuSubmenu(shareItem)
        ? shareItem.items.find((item) => item.id === "share-instagramStory")
        : undefined;
    expect(story).toMatchObject({ onSelect: storySelect });
  });

  it("offers nothing without a share", () => {
    const { result } = renderHook(() => useStudioFoldedShareItems(undefined), {
      wrapper,
    });
    expect(result.current.items).toEqual([]);
  });
});
