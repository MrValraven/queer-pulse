import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MessageActions } from "./MessageActions";
import { ReactionChips } from "./ReactionChips";

// Each label reads as its catalog key, so the queries below name the line.
vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const LOVE_FROM_TWO = [{ key: "love" as const, count: 2, mine: false }];

describe("reaction controls where the member may not react (ENG-762)", () => {
  it("offers the React button when a reaction toggle is wired", () => {
    render(
      <MessageActions
        onReact={vi.fn()}
        onOpenOverlay={vi.fn()}
        myReactionKeys={[]}
      />,
    );
    expect(
      screen.getByRole("button", { name: "messages:actions.react" }),
    ).toBeTruthy();
  });

  it("hides the React button and keeps More when no toggle is wired", () => {
    render(<MessageActions onOpenOverlay={vi.fn()} myReactionKeys={[]} />);
    expect(
      screen.queryByRole("button", { name: "messages:actions.react" }),
    ).toBeNull();
    expect(
      screen.getByRole("button", { name: "messages:actions.more" }),
    ).toBeTruthy();
  });

  it("shows the counts on read-only chips and toggles nothing", () => {
    const { container } = render(<ReactionChips reactions={LOVE_FROM_TWO} />);
    const chip = container.querySelector("button");
    expect(chip?.getAttribute("aria-disabled")).toBe("true");
    expect(chip?.textContent).toContain("2");
  });

  it("toggles a chip when a reaction toggle is wired", () => {
    const onToggle = vi.fn();
    const { container } = render(
      <ReactionChips reactions={LOVE_FROM_TWO} onToggle={onToggle} />,
    );
    const chip = container.querySelector("button");
    expect(chip?.hasAttribute("aria-disabled")).toBe(false);
    fireEvent.click(chip!);
    expect(onToggle).toHaveBeenCalledWith("love", false);
  });
});
