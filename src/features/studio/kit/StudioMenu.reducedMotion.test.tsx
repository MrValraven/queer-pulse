import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../app/providers/MotionProvider";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { StudioMenu, type StudioMenuItem } from "./StudioMenu";
import { unplacedMenuStyle } from "./studioMenuPlacement";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Answers the reduced-motion query with true, the touch-layout query
 *  (StudioMenu's phone mode) with `isPhone`, and every other query with
 *  false. */
function mockReducedMotion(isPhone: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches:
      query === REDUCED_MOTION_QUERY ||
      (isPhone && query.includes("(pointer: coarse)")),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}

/** A Web Animation that ends on the next microtask, the way a real one
 *  ends and hands its end value back to the element. */
function settlingAnimation() {
  const animation = {
    startTime: null as number | null,
    currentTime: 0,
    playbackRate: 1,
    playState: "running" as AnimationPlayState,
    onfinish: null as (() => void) | null,
    play: () => {},
    pause: () => {},
    cancel: () => {
      animation.playState = "idle";
    },
    finish: () => {
      if (animation.playState !== "running") return;
      animation.playState = "finished";
      animation.onfinish?.();
    },
  };
  queueMicrotask(() => animation.finish());
  return animation;
}

// Web Animations stand in on Element itself, so motion hands each value
// it can to them, as in a browser (jsdom has none). Set before any render
// in this file: motion reads the support once.
let animateSpy = vi.fn(settlingAnimation);
beforeEach(() => {
  animateSpy = vi.fn(settlingAnimation);
  Object.defineProperty(Element.prototype, "animate", {
    configurable: true,
    writable: true,
    value: animateSpy,
  });
});

afterEach(() => {
  Reflect.deleteProperty(Element.prototype, "animate");
  vi.restoreAllMocks();
});

const TRIGGER_NAME = "More actions";
const MENU_NAME = "Track actions";

function menuItems(): StudioMenuItem[] {
  return [
    { id: "playNext", label: "Play next", onSelect: vi.fn() },
    {
      id: "share",
      type: "submenu",
      label: "Share",
      items: [
        { id: "share-message", label: "Send in a message", onSelect: vi.fn() },
        { id: "share-copyLink", label: "Copy link", onSelect: vi.fn() },
      ],
    },
  ];
}

async function renderMenu() {
  render(
    <TestProviders>
      <MotionProvider>
        <StudioMenu
          trigger={<button type="button" aria-label={TRIGGER_NAME} />}
          label={MENU_NAME}
          items={menuItems()}
        />
      </MotionProvider>
    </TestProviders>,
  );
  await awaitCatalog("studio");
  return screen.getByRole("button", { name: TRIGGER_NAME });
}

/** Every opacity a list's inline style holds, from now until `stop`. */
function recordOpacity(element: HTMLElement) {
  const values = [parseFloat(element.style.opacity || "1")];
  const observer = new MutationObserver(() => {
    values.push(parseFloat(element.style.opacity || "1"));
  });
  observer.observe(element, { attributes: true, attributeFilter: ["style"] });
  return { values, stop: () => observer.disconnect() };
}

/** Each recorded opacity beside the one before it. */
function consecutivePairs(values: number[]) {
  return values.slice(1).map((value, index) => {
    const previous = values[index];
    if (previous === undefined)
      throw new Error(`Expected a recorded opacity before index ${index + 1}`);
    return { previous, value };
  });
}

const isNeverRising = (values: number[]) =>
  consecutivePairs(values).every(({ previous, value }) => value <= previous);
const isNeverFalling = (values: number[]) =>
  consecutivePairs(values).every(({ previous, value }) => value >= previous);

describe("StudioMenu with reduced motion", () => {
  it("moves focus to the first item on a keyboard open", async () => {
    mockReducedMotion(false);
    const trigger = await renderMenu();
    trigger.focus();
    // Enter on a button: the key, then a click with no press count.
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.click(trigger, { detail: 0 });

    await screen.findByRole("menu", { name: MENU_NAME });
    await waitFor(() =>
      expect(screen.getByRole("menuitem", { name: "Play next" })).toHaveFocus(),
    );
    expect(trigger).not.toHaveFocus();
  });

  it("keeps the panel focusable before its first placement", () => {
    // The unplaced panel is clipped away and takes no pointer, and is never
    // hidden with visibility, which would block focus under reduced motion.
    expect(unplacedMenuStyle(false, true)).toEqual({
      clipPath: "inset(50%)",
      pointerEvents: "none",
    });
    expect(unplacedMenuStyle(true, true)).toEqual({
      clipPath: undefined,
      pointerEvents: undefined,
    });
    expect(unplacedMenuStyle(true, false).pointerEvents).toBe("none");
    expect(Object.keys(unplacedMenuStyle(false, true))).not.toContain(
      "visibility",
    );
  });

  it("fades the outgoing list to 0 and the incoming one to 1 without a step back", async () => {
    mockReducedMotion(true);
    const trigger = await renderMenu();
    fireEvent.click(trigger, { detail: 0 });
    await screen.findByRole("menu", { name: MENU_NAME });

    const outgoing = screen.getByRole("menuitem", {
      name: "Play next",
    }).parentElement;
    if (!outgoing) throw new Error("Expected the root list around its rows");
    const outgoingOpacity = recordOpacity(outgoing);

    fireEvent.click(screen.getByRole("menuitem", { name: "Share" }));
    const incoming = screen.getByRole("menuitem", {
      name: "Back, Share",
    }).parentElement;
    if (!incoming) throw new Error("Expected the submenu list around Back");
    const incomingOpacity = recordOpacity(incoming);

    await waitFor(() => expect(outgoing.isConnected).toBe(false));
    await waitFor(() => expect(incoming.style.opacity).toBe("1"));
    outgoingOpacity.stop();
    incomingOpacity.stop();

    // The fades run on motion's frame loop: a Web Animation's end would
    // leave the old value showing for a frame.
    expect(animateSpy.mock.contexts).not.toContain(outgoing);
    expect(animateSpy.mock.contexts).not.toContain(incoming);
    // The outgoing list's last style is opacity 0, and it never climbs
    // back on its way out; the incoming list never drops back.
    expect(outgoing.style.opacity).toBe("0");
    expect(isNeverRising(outgoingOpacity.values)).toBe(true);
    expect(isNeverFalling(incomingOpacity.values)).toBe(true);
  });

  it("opens the panel to 1 and closes it to 0 without a step back", async () => {
    mockReducedMotion(false);
    const trigger = await renderMenu();
    fireEvent.click(trigger, { detail: 0 });
    const panel = screen.getByRole("menu", { name: MENU_NAME });
    const openOpacity = recordOpacity(panel);
    await waitFor(() => expect(panel.style.opacity).toBe("1"));
    openOpacity.stop();

    const closeOpacity = recordOpacity(panel);
    fireEvent.keyDown(document.activeElement ?? panel, { key: "Escape" });
    await waitFor(() => expect(panel.isConnected).toBe(false));
    closeOpacity.stop();

    // The panel's fades run on motion's frame loop: a Web Animation's end
    // would leave the old value showing for a frame.
    expect(animateSpy.mock.contexts).not.toContain(panel);
    expect(isNeverFalling(openOpacity.values)).toBe(true);
    // Its last style on the way out is opacity 0, and it never climbs back.
    expect(panel.style.opacity).toBe("0");
    expect(isNeverRising(closeOpacity.values)).toBe(true);
    expect(trigger).toHaveFocus();
  });
});
