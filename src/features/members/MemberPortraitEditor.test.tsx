import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import { awaitCatalog } from "../../test/awaitCatalog";
import { PointerEventStub } from "../../test/pointerEventStub";
import {
  MemberPortraitEditor,
  type MemberPortraitEditorProps,
} from "./MemberPortraitEditor";

const FRAME_NAME = "Your photo on the directory card";

/** `members` is a lazy namespace, so the helper waits for its catalog. */
async function renderEditor(
  overrides: Partial<MemberPortraitEditorProps> = {},
) {
  const onFramingChange = vi.fn<(framing: PhotoFraming) => void>();
  const onCancel = vi.fn();
  const editorWith = (props: Partial<MemberPortraitEditorProps>) => (
    <I18nProvider>
      <MemberPortraitEditor
        initials="TC"
        tint="default"
        src="https://img/me.jpg"
        framing={null}
        isEditing={false}
        isLocked={false}
        onFramingChange={onFramingChange}
        onCancel={onCancel}
        {...props}
      />
    </I18nProvider>
  );
  const view = render(editorWith(overrides));
  await awaitCatalog("members");
  const rerenderWith = (props: Partial<MemberPortraitEditorProps>) =>
    view.rerender(editorWith({ ...overrides, ...props }));
  return { onFramingChange, onCancel, rerenderWith, container: view.container };
}

/** Gives the edit frame a 120 by 200 box and the photo a 400 by 400 source. */
function measureEditFrame(container: HTMLElement) {
  const frame = screen.getByRole("group", { name: FRAME_NAME });
  frame.getBoundingClientRect = () => ({
    width: 120,
    height: 200,
    top: 0,
    left: 0,
    right: 120,
    bottom: 200,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
  const image = container.querySelector("img");
  if (!image) throw new Error("The portrait rendered no photo");
  Object.defineProperty(image, "naturalWidth", {
    value: 400,
    configurable: true,
  });
  Object.defineProperty(image, "naturalHeight", {
    value: 400,
    configurable: true,
  });
  return frame;
}

beforeEach(() => {
  vi.stubGlobal("PointerEvent", PointerEventStub);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("MemberPortraitEditor", () => {
  it("is a plain portrait outside edit mode", async () => {
    await renderEditor();
    expect(screen.queryByRole("group")).toBeNull();
    expect(screen.queryByRole("slider")).toBeNull();
  });

  it("names the frame in edit mode and leaves the zoom slider to the toolbar", async () => {
    await renderEditor({ isEditing: true });
    expect(screen.getByRole("group", { name: FRAME_NAME })).toHaveAttribute(
      "tabindex",
      "0",
    );
    expect(screen.queryByRole("slider")).toBeNull();
  });

  it("moves focus to the frame when edit mode starts", async () => {
    const { rerenderWith } = await renderEditor();
    rerenderWith({ isEditing: true });
    expect(screen.getByRole("group", { name: FRAME_NAME })).toHaveFocus();
  });

  it("moves focus to the frame when it mounts already in edit mode", async () => {
    await renderEditor({ isEditing: true });
    expect(screen.getByRole("group", { name: FRAME_NAME })).toHaveFocus();
  });

  it("lets go of a drag that edit mode ended before the pointer lifted", async () => {
    const { container, rerenderWith } = await renderEditor({
      isEditing: true,
      framing: { focusX: 0.5, focusY: 0.3, zoom: 2 },
    });
    const frame = measureEditFrame(container);
    fireEvent.pointerDown(frame, { pointerId: 1, clientX: 60, clientY: 100 });
    expect(frame.className).toContain("frameDragging");
    rerenderWith({ isEditing: false });
    fireEvent.pointerUp(frame, { pointerId: 1, clientX: 60, clientY: 100 });
    rerenderWith({ isEditing: true });
    expect(frame.className).not.toContain("frameDragging");
  });

  it("starts an unframed photo from the card's fixed placement", async () => {
    const { onFramingChange, container } = await renderEditor({
      isEditing: true,
    });
    const group = measureEditFrame(container);
    fireEvent.keyDown(group, { key: "+" });
    expect(onFramingChange).toHaveBeenLastCalledWith({
      focusX: 0.5,
      focusY: 0.3,
      zoom: 1.1,
    });
  });

  it("drags both axes in one move", async () => {
    const { onFramingChange, container } = await renderEditor({
      isEditing: true,
      framing: { focusX: 0.5, focusY: 0.3, zoom: 2 },
    });
    const group = measureEditFrame(container);
    fireEvent.pointerDown(group, { pointerId: 1, clientX: 60, clientY: 100 });
    fireEvent.pointerMove(group, { pointerId: 1, clientX: 40, clientY: 80 });
    const last = onFramingChange.mock.calls.at(-1)![0];
    expect(last.focusX).toBeGreaterThan(0.5);
    expect(last.focusY).toBeGreaterThan(0.3);
  });

  it("Escape cancels framing and never reaches the profile editor's window listener", async () => {
    const { onCancel } = await renderEditor({ isEditing: true });
    const windowListener = vi.fn();
    window.addEventListener("keydown", windowListener);
    try {
      const group = screen.getByRole("group", { name: FRAME_NAME });
      fireEvent.keyDown(group, { key: "Escape" });
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(windowListener).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener("keydown", windowListener);
    }
  });

  it("ignores drags and keys while locked", async () => {
    const { onFramingChange, container } = await renderEditor({
      isEditing: true,
      isLocked: true,
      framing: { focusX: 0.5, focusY: 0.3, zoom: 2 },
    });
    const group = measureEditFrame(container);
    fireEvent.pointerDown(group, { pointerId: 1, clientX: 60, clientY: 100 });
    fireEvent.pointerMove(group, { pointerId: 1, clientX: 40, clientY: 80 });
    fireEvent.keyDown(group, { key: "ArrowRight" });
    fireEvent.keyDown(group, { key: "+" });
    expect(onFramingChange).not.toHaveBeenCalled();
  });
});
