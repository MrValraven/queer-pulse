import type { ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import type { ShareContent, ShareMenuOption } from "./shareMenu.types";
import { useShareMenuItems } from "./useShareMenuItems";
import { useShareToChat } from "./useShareToChat";

const wrapper = ({ children }: { children: ReactNode }) => (
  <TestProviders>{children}</TestProviders>
);

const eventContent: ShareContent = {
  path: "/gatherings/queer-book-club",
  title: "Queer Book Club",
  kind: "gathering",
  text: "Queer Book Club",
};

const instagramStoryItem: ShareMenuOption = {
  key: "instagramStory",
  icon: <span />,
  label: "Instagram story",
  onSelect: vi.fn(),
};

function useItemKeys(extraItems?: readonly ShareMenuOption[]) {
  const shareToChat = useShareToChat();
  return useShareMenuItems(eventContent, shareToChat, { extraItems }).map(
    (item) => item.key,
  );
}

describe("Extra items in the share menu", () => {
  it("places extra items right after WhatsApp", () => {
    const { result } = renderHook(() => useItemKeys([instagramStoryItem]), {
      wrapper,
    });
    expect(result.current.indexOf("instagramStory")).toBe(
      result.current.indexOf("whatsApp") + 1,
    );
  });

  it("places extra items before the device share sheet and the copy items", () => {
    const { result } = renderHook(() => useItemKeys([instagramStoryItem]), {
      wrapper,
    });
    const storyIndex = result.current.indexOf("instagramStory");
    expect(storyIndex).toBeGreaterThan(-1);
    expect(storyIndex).toBeLessThan(result.current.indexOf("copyMessage"));
    expect(storyIndex).toBeLessThan(result.current.indexOf("copyLink"));
  });

  it("leaves the list unchanged without extra items", () => {
    const { result: baseline } = renderHook(() => useItemKeys(), { wrapper });
    const { result: withEmptyList } = renderHook(() => useItemKeys([]), {
      wrapper,
    });
    expect(baseline.current).not.toContain("instagramStory");
    expect(withEmptyList.current).toEqual(baseline.current);
  });

  it("keeps every baseline item when extra items are added", () => {
    const { result: baseline } = renderHook(() => useItemKeys(), { wrapper });
    const { result: withExtra } = renderHook(
      () => useItemKeys([instagramStoryItem]),
      { wrapper },
    );
    expect(withExtra.current.filter((key) => key !== "instagramStory")).toEqual(
      baseline.current,
    );
  });
});
