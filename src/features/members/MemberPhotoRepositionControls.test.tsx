import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { MemberPhotoFramingError } from "./api/memberPhotoFraming.api";
import {
  MemberPhotoRepositionControls,
  type MemberPhotoRepositionControlsProps,
} from "./MemberPhotoRepositionControls";

const ZOOM_NAME = "Zoom your photo";

/** `members` is a lazy namespace, so the helper waits for its catalog. The
 *  controls sit in their own box: the toast region keeps an empty alert of
 *  its own beside them. */
async function renderControls(
  overrides: Partial<MemberPhotoRepositionControlsProps>,
) {
  const props: MemberPhotoRepositionControlsProps = {
    isRepositionAvailable: true,
    hasUnsavedNewPhoto: false,
    isEditing: true,
    isDirty: true,
    isSaving: false,
    error: null,
    framing: null,
    onFramingChange: vi.fn<(framing: PhotoFraming) => void>(),
    onStart: vi.fn(),
    onSave: vi.fn(),
    onCancel: vi.fn(),
    ...overrides,
  };
  const controlsWith = (
    changes: Partial<MemberPhotoRepositionControlsProps>,
  ) => (
    <TestProviders>
      <div data-testid="reposition-controls">
        <MemberPhotoRepositionControls {...props} {...changes} />
      </div>
    </TestProviders>
  );
  const view = render(controlsWith({}));
  await awaitCatalog("members");
  const rerenderWith = (changes: Partial<MemberPhotoRepositionControlsProps>) =>
    view.rerender(controlsWith(changes));
  return Object.assign(props, { rerenderWith });
}

function alertInControls() {
  return within(screen.getByTestId("reposition-controls")).findByRole("alert");
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("MemberPhotoRepositionControls", () => {
  it("offers Reposition photo when a saved photo can be framed", async () => {
    const props = await renderControls({ isEditing: false });
    fireEvent.click(
      await screen.findByRole("button", { name: "Reposition photo" }),
    );
    expect(props.onStart).toHaveBeenCalledTimes(1);
  });

  it("hides the entry and shows the note when a new photo is unsaved", async () => {
    await renderControls({
      isEditing: false,
      isRepositionAvailable: false,
      hasUnsavedNewPhoto: true,
    });
    expect(
      await screen.findByText(
        "Save your new photo first, then you can reposition it.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Reposition photo" }),
    ).toBeNull();
  });

  it("shows Save position and Cancel in edit mode, Save disabled until something moved", async () => {
    await renderControls({ isDirty: false });
    expect(
      await screen.findByRole("group", { name: "Photo position" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeEnabled();
    expect(
      screen.getByRole("button", { name: "Save position" }),
    ).toBeDisabled();
    expect(
      screen.queryByRole("button", { name: "Reposition photo" }),
    ).toBeNull();
  });

  it("labels Save as Saving position while the save runs", async () => {
    await renderControls({ isSaving: true });
    expect(
      await screen.findByRole("button", { name: "Saving position" }),
    ).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("keeps focus on Save while the save runs and ignores clicks", async () => {
    const props = await renderControls({});
    const saveButton = await screen.findByRole("button", {
      name: "Save position",
    });
    saveButton.focus();
    props.rerenderWith({ isSaving: true, isDirty: false });
    const savingButton = screen.getByRole("button", {
      name: "Saving position",
    });
    expect(savingButton).toHaveFocus();
    expect(savingButton).not.toBeDisabled();
    fireEvent.click(savingButton);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(props.onSave).not.toHaveBeenCalled();
    expect(props.onCancel).not.toHaveBeenCalled();
  });

  it("puts focus back on Save when a failed save left it on the page body", async () => {
    const props = await renderControls({ isSaving: true });
    await screen.findByRole("button", { name: "Saving position" });
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    expect(document.activeElement).toBe(document.body);
    props.rerenderWith({
      isSaving: false,
      error: { reason: "photoChanged", status: 409 },
    });
    expect(screen.getByRole("button", { name: "Save position" })).toHaveFocus();
  });

  it("Escape in the toolbar cancels framing and stops before the window", async () => {
    const props = await renderControls({});
    const windowListener = vi.fn();
    window.addEventListener("keydown", windowListener);
    try {
      fireEvent.keyDown(
        await screen.findByRole("button", { name: "Save position" }),
        { key: "Escape" },
      );
      expect(props.onCancel).toHaveBeenCalledTimes(1);
      expect(windowListener).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener("keydown", windowListener);
    }
  });

  it("puts the zoom slider in the toolbar, starting from the card's fixed placement", async () => {
    const props = await renderControls({});
    const toolbar = await screen.findByRole("group", {
      name: "Photo position",
    });
    const slider = within(toolbar).getByRole("slider", { name: ZOOM_NAME });
    expect(slider).toHaveAttribute("min", "1");
    expect(slider).toHaveAttribute("max", "3");
    expect(slider).toHaveValue("1");
    fireEvent.change(slider, { target: { value: "2" } });
    expect(props.onFramingChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ zoom: 2 }),
    );
  });

  it("shows the framing the frame holds on the slider", async () => {
    await renderControls({ framing: { focusX: 0.5, focusY: 0.3, zoom: 1.5 } });
    expect(await screen.findByRole("slider", { name: ZOOM_NAME })).toHaveValue(
      "1.5",
    );
  });

  it("disables the slider while the save runs", async () => {
    await renderControls({ isSaving: true });
    expect(
      await screen.findByRole("slider", { name: ZOOM_NAME }),
    ).toBeDisabled();
  });

  it("Escape on the zoom slider cancels framing and stops before the window", async () => {
    const props = await renderControls({});
    const windowListener = vi.fn();
    window.addEventListener("keydown", windowListener);
    try {
      fireEvent.keyDown(
        await screen.findByRole("slider", { name: ZOOM_NAME }),
        { key: "Escape" },
      );
      expect(props.onCancel).toHaveBeenCalledTimes(1);
      expect(windowListener).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener("keydown", windowListener);
    }
  });

  it("scrolls the toolbar into view once edit mode has opened it", async () => {
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    const props = await renderControls({ isEditing: false });
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    props.rerenderWith({ isEditing: true });
    expect(scrollIntoView).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(scrollIntoView).toHaveBeenCalledWith(
      expect.objectContaining({ block: "nearest" }),
    );
  });

  it("names the reason when the save failed", async () => {
    const error: MemberPhotoFramingError = {
      reason: "photoChanged",
      status: 409,
    };
    await renderControls({ error });
    expect(await alertInControls()).toHaveTextContent(
      "Your photo changed in another tab. Save or close your profile edit, reload, then reposition it.",
    );
  });

  it("puts the status into the refused copy", async () => {
    await renderControls({ error: { reason: "refused", status: 418 } });
    expect(await alertInControls()).toHaveTextContent("(error 418)");
  });
});
