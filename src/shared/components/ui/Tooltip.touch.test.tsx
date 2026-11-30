import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PointerEventStub } from "../../../test/pointerEventStub";
import { Tooltip } from "./Tooltip";
import styles from "./Tooltip.module.css";

beforeEach(() => {
  vi.stubGlobal("PointerEvent", PointerEventStub);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const tapWithTouch = (element: HTMLElement) =>
  fireEvent.pointerDown(element, { pointerType: "touch" });

describe("Tooltip touch reveal (anchored)", () => {
  it("shows the bubble when a plain trigger is tapped", () => {
    render(
      <Tooltip label="Share">
        <button type="button" aria-label="Share">
          S
        </button>
      </Tooltip>,
    );
    tapWithTouch(screen.getByRole("button", { name: "Share" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass(
      styles.open!,
    );
  });

  it("does not show the bubble when a menu trigger (aria-haspopup) is tapped", () => {
    render(
      <Tooltip label="More options">
        <button type="button" aria-label="More options" aria-haspopup="menu">
          ...
        </button>
      </Tooltip>,
    );
    tapWithTouch(screen.getByRole("button", { name: "More options" }));
    expect(screen.getByRole("tooltip", { hidden: true })).not.toHaveClass(
      styles.open!,
    );
  });

  it("still shows the bubble when aria-haspopup is false", () => {
    render(
      <Tooltip label="Share">
        <button type="button" aria-label="Share" aria-haspopup="false">
          S
        </button>
      </Tooltip>,
    );
    tapWithTouch(screen.getByRole("button", { name: "Share" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass(
      styles.open!,
    );
  });
});

describe("Tooltip touch reveal (floating)", () => {
  it("shows the bubble when a plain trigger is tapped", () => {
    render(
      <Tooltip label="Share" placement="floating-top">
        <button type="button" aria-label="Share">
          S
        </button>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip", { hidden: true })).toBeNull();
    tapWithTouch(screen.getByRole("button", { name: "Share" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent(
      "Share",
    );
  });

  it("does not show the bubble when a menu trigger (aria-haspopup) is tapped", () => {
    render(
      <Tooltip label="More options" placement="floating-top">
        <button type="button" aria-label="More options" aria-haspopup="menu">
          ...
        </button>
      </Tooltip>,
    );
    tapWithTouch(screen.getByRole("button", { name: "More options" }));
    expect(screen.queryByRole("tooltip", { hidden: true })).toBeNull();
  });
});
