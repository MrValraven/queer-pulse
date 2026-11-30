import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../app/providers/MotionProvider";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { StudioMenu, type StudioMenuItem } from "./StudioMenu";

/** Answers the touch-layout query (StudioMenu's phone mode) with `isPhone`
 *  and every other query with false, the desktop default. */
function mockTouchLayout(isPhone: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: isPhone && query.includes("(pointer: coarse)"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}

const TRIGGER_NAME = "More actions";
/** Back's accessible name: what it does, then the submenu it sits on. */
const BACK_NAME = "Back, Share";

function menuItems(onCopyLink: () => void): StudioMenuItem[] {
  return [
    { id: "playNext", label: "Play next", onSelect: vi.fn() },
    {
      id: "share",
      type: "submenu",
      label: "Share",
      items: [
        { id: "share-message", label: "Send in a message", onSelect: vi.fn() },
        { id: "share-copyLink", label: "Copy link", onSelect: onCopyLink },
      ],
    },
  ];
}

async function openMenu(onCopyLink: () => void = vi.fn()) {
  render(
    <TestProviders>
      <MotionProvider>
        <StudioMenu
          trigger={<button type="button" aria-label={TRIGGER_NAME} />}
          label="Track actions"
          items={menuItems(onCopyLink)}
        />
      </MotionProvider>
    </TestProviders>,
  );
  await awaitCatalog("studio");
  fireEvent.click(screen.getByRole("button", { name: "More actions" }));
  await screen.findByRole("menu", { name: "Track actions" });
  return screen.getByRole("menuitem", { name: "Share" });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("StudioMenu submenu on a computer", () => {
  it("renders one Share row that says it opens a menu", async () => {
    mockTouchLayout(false);
    const shareRow = await openMenu();
    expect(shareRow).toHaveAttribute("aria-haspopup", "menu");
    expect(shareRow).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("menuitem")).toHaveLength(2);
    expect(screen.queryByRole("menuitem", { name: "Copy link" })).toBeNull();
  });

  it("opens on ArrowRight onto its first item and closes on ArrowLeft back to the row", async () => {
    mockTouchLayout(false);
    const shareRow = await openMenu();
    shareRow.focus();
    fireEvent.keyDown(shareRow, { key: "ArrowRight" });

    const flyout = await screen.findByRole("menu", { name: "Share" });
    expect(shareRow).toHaveAttribute("aria-expanded", "true");
    expect(shareRow).toHaveAttribute("aria-controls", flyout.id);
    await waitFor(() =>
      expect(
        screen.getByRole("menuitem", { name: "Send in a message" }),
      ).toHaveFocus(),
    );

    fireEvent.keyDown(flyout, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Copy link" })).toHaveFocus();

    fireEvent.keyDown(document.activeElement ?? flyout, { key: "ArrowLeft" });
    expect(shareRow).toHaveFocus();
    await waitFor(() =>
      expect(screen.queryByRole("menu", { name: "Share" })).toBeNull(),
    );
    expect(
      screen.getByRole("menu", { name: "Track actions" }),
    ).toBeInTheDocument();
  });

  it("closes a pointer-opened flyout when keyboard focus moves to another row", async () => {
    mockTouchLayout(false);
    const shareRow = await openMenu();
    shareRow.focus();
    // A mouse click carries a press count: the flyout opens, focus stays.
    fireEvent.click(shareRow, { detail: 1 });
    await screen.findByRole("menu", { name: "Share" });
    expect(shareRow).toHaveAttribute("aria-expanded", "true");
    expect(shareRow).toHaveAttribute("data-flyout-open", "true");
    expect(shareRow).toHaveFocus();

    fireEvent.keyDown(shareRow, { key: "ArrowUp" });
    expect(screen.getByRole("menuitem", { name: "Play next" })).toHaveFocus();
    expect(shareRow).toHaveAttribute("aria-expanded", "false");
    expect(shareRow).not.toHaveAttribute("data-flyout-open");
    await waitFor(() =>
      expect(screen.queryByRole("menu", { name: "Share" })).toBeNull(),
    );
  });

  it("closes the submenu on a first Escape and the whole menu on a second", async () => {
    mockTouchLayout(false);
    const shareRow = await openMenu();
    shareRow.focus();
    // A click with no press count, as Enter or Space sends.
    fireEvent.click(shareRow);
    await screen.findByRole("menu", { name: "Share" });
    await waitFor(() =>
      expect(
        screen.getByRole("menuitem", { name: "Send in a message" }),
      ).toHaveFocus(),
    );

    fireEvent.keyDown(document.activeElement ?? document.body, {
      key: "Escape",
    });
    expect(shareRow).toHaveFocus();
    await waitFor(() =>
      expect(screen.queryByRole("menu", { name: "Share" })).toBeNull(),
    );

    fireEvent.keyDown(shareRow, { key: "Escape" });
    await waitFor(() => expect(screen.queryAllByRole("menu")).toHaveLength(0));
    expect(screen.getByRole("button", { name: "More actions" })).toHaveFocus();
  });

  it("runs a share item in the same press and closes the whole menu", async () => {
    mockTouchLayout(false);
    const onCopyLink = vi.fn();
    const shareRow = await openMenu(onCopyLink);
    fireEvent.click(shareRow);
    const copyLink = await screen.findByRole("menuitem", { name: "Copy link" });

    fireEvent.click(copyLink);
    // Synchronous: called before anything is awaited.
    expect(onCopyLink).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryAllByRole("menu")).toHaveLength(0));
    expect(screen.getByRole("button", { name: "More actions" })).toHaveFocus();
  });
});

describe("StudioMenu submenu on a phone", () => {
  it("swaps the list for the share options under Back, and Back returns", async () => {
    mockTouchLayout(true);
    const shareRow = await openMenu();
    fireEvent.click(shareRow);

    const back = await screen.findByRole("menuitem", { name: BACK_NAME });
    const drilled = screen.getByRole("menu", { name: "Share" });
    expect(screen.queryAllByRole("menu")).toHaveLength(1);
    // Back shows where the member is, and its name holds that visible text
    // after what it does (WCAG 2.5.3).
    expect(back).toHaveTextContent("Share");
    expect(back).toHaveAccessibleName("Back, Share");
    expect(back.nextElementSibling).toHaveAttribute("role", "separator");
    expect(within(drilled).getAllByRole("separator").length).toBeGreaterThan(0);
    await waitFor(() =>
      expect(
        screen.getByRole("menuitem", { name: "Send in a message" }),
      ).toHaveFocus(),
    );
    await waitFor(() =>
      expect(screen.queryByRole("menuitem", { name: "Play next" })).toBeNull(),
    );

    fireEvent.click(back);
    const returnedShareRow = await screen.findByRole("menuitem", {
      name: "Share",
    });
    await waitFor(() => expect(returnedShareRow).toHaveFocus());
    await waitFor(() =>
      expect(screen.queryByRole("menuitem", { name: BACK_NAME })).toBeNull(),
    );
    expect(
      screen.getByRole("menu", { name: "Track actions" }),
    ).toBeInTheDocument();
  });

  it("moves focus to the Share row on a Back pressed while the parent list still fades out", async () => {
    mockTouchLayout(true);
    const shareRow = await openMenu();
    fireEvent.click(shareRow);
    // Pressed at once: the parent list is still fading out, so it has to
    // mount afresh to take focus.
    fireEvent.click(screen.getByRole("menuitem", { name: BACK_NAME }));

    await waitFor(() =>
      expect(screen.getByRole("menuitem", { name: "Share" })).toHaveFocus(),
    );
    expect(
      screen.getByRole("menu", { name: "Track actions" }),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByRole("menuitem", { name: BACK_NAME })).toBeNull(),
    );
    expect(screen.getByRole("menuitem", { name: "Share" })).toHaveFocus();
  });

  it("opens the submenu at its top and brings the Share row back into view", async () => {
    mockTouchLayout(true);
    const scrollIntoView = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      value: scrollIntoView,
      configurable: true,
      writable: true,
    });
    try {
      const shareRow = await openMenu();
      const list = screen.getByRole("menu").firstElementChild;
      if (!(list instanceof HTMLElement))
        throw new Error(
          "Expected the menu's scrolling list as its first child",
        );
      // The root list was scrolled down to reach Share.
      let listScrollTop = 120;
      Object.defineProperty(list, "scrollTop", {
        configurable: true,
        get: () => listScrollTop,
        set: (value: number) => {
          listScrollTop = value;
        },
      });

      fireEvent.click(shareRow);
      const back = await screen.findByRole("menuitem", { name: BACK_NAME });
      expect(listScrollTop).toBe(0);

      fireEvent.click(back);
      const returnedShareRow = await screen.findByRole("menuitem", {
        name: "Share",
      });
      await waitFor(() => expect(returnedShareRow).toHaveFocus());
      expect(scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
      expect(scrollIntoView.mock.contexts).toContain(returnedShareRow);
    } finally {
      Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    }
  });

  it("goes back on ArrowLeft and runs a share item in the same tap", async () => {
    mockTouchLayout(true);
    const onCopyLink = vi.fn();
    const shareRow = await openMenu(onCopyLink);
    shareRow.focus();
    fireEvent.keyDown(shareRow, { key: "ArrowRight" });
    const sendInMessage = await screen.findByRole("menuitem", {
      name: "Send in a message",
    });
    await waitFor(() => expect(sendInMessage).toHaveFocus());

    fireEvent.keyDown(sendInMessage, { key: "ArrowLeft" });
    const returnedShareRow = await screen.findByRole("menuitem", {
      name: "Share",
    });
    await waitFor(() => expect(returnedShareRow).toHaveFocus());

    fireEvent.click(returnedShareRow);
    const copyLink = await screen.findByRole("menuitem", { name: "Copy link" });
    fireEvent.click(copyLink);
    expect(onCopyLink).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryAllByRole("menu")).toHaveLength(0));
  });
});
