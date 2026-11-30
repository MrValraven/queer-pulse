import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { clearStoryBlobCache } from "../../shared/storyShare/storyBlobCache";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { gatheringDetails, type GatheringDetail } from "./data";
import { useEventStoryShare } from "./useEventStoryShare";

const showToast = vi.fn();
vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast }),
}));

const { renderStoryImageBlob } = vi.hoisted(() => ({
  renderStoryImageBlob: vi.fn<(content: unknown) => Promise<Blob>>(),
}));
vi.mock("./shareKit/storyImage", () => ({ renderStoryImageBlob }));

const wrapper = ({ children }: { children: ReactNode }) => (
  <TestProviders>{children}</TestProviders>
);

function demoEvent(): GatheringDetail {
  const event = gatheringDetails["supper-club-12"];
  if (!event) {
    throw new Error(
      "Demo event supper-club-12 is missing from gatheringDetails",
    );
  }
  return event;
}

const publicEvent: GatheringDetail = { ...demoEvent(), visibility: "public" };

/** A promise the test settles by hand, to finish a drawing at a chosen moment. */
function deferredBlob() {
  let resolve!: (blob: Blob) => void;
  let reject!: (cause: Error) => void;
  const promise = new Promise<Blob>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

/** Runs `action` inside act and lets the hook's pending drawing settle. */
async function actAndSettle(action: () => void) {
  await act(async () => {
    action();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
  });
}

async function renderStoryHook(
  gathering: GatheringDetail,
  isCalendarAvailable: boolean,
) {
  const rendered = renderHook(
    () => useEventStoryShare(gathering, isCalendarAvailable),
    { wrapper },
  );
  await awaitCatalog("gatherings");
  return rendered;
}

describe("useEventStoryShare", () => {
  beforeEach(() => {
    clearStoryBlobCache();
    showToast.mockClear();
    renderStoryImageBlob.mockReset();
  });

  it("offers no menu item for a members-only event", async () => {
    const { result } = await renderStoryHook(
      { ...publicEvent, visibility: "members" },
      true,
    );
    expect(result.current.menuItem).toBeNull();
  });

  it("offers the item for an invite-only event to its host, and not to anyone else", async () => {
    const inviteOnlyEvent: GatheringDetail = {
      ...publicEvent,
      visibility: "invite_only",
    };
    const hostView = await renderStoryHook(
      { ...inviteOnlyEvent, viewerIsOrganizer: true },
      true,
    );
    expect(hostView.result.current.menuItem?.key).toBe("instagramStory");

    const memberView = await renderStoryHook(
      { ...inviteOnlyEvent, viewerIsOrganizer: false },
      true,
    );
    expect(memberView.result.current.menuItem).toBeNull();
  });

  it("offers the item for a public upcoming event", async () => {
    const { result } = await renderStoryHook(publicEvent, true);
    expect(result.current.menuItem?.key).toBe("instagramStory");
    expect(result.current.menuItem?.label).toBe("Instagram story");
  });

  it("offers no menu item once the event is over", async () => {
    const { result } = await renderStoryHook(publicEvent, false);
    expect(result.current.menuItem).toBeNull();
  });

  it("offers no menu item and does not throw when the event's date cannot be formatted", async () => {
    // Intl throws a RangeError for an invalid date; the render must survive it.
    const { result } = await renderStoryHook(
      { ...publicEvent, date: new Date("not a date") },
      true,
    );
    expect(result.current.menuItem).toBeNull();
  });

  it("keeps the item for an event whose time zone name is unusable", async () => {
    // eventZoneFormat already falls back to the viewer's clock for a zone
    // Intl rejects, so the story prints in the viewer's zone.
    const { result } = await renderStoryHook(
      { ...publicEvent, timezone: "Not/A_Zone" },
      true,
    );
    expect(result.current.menuItem?.key).toBe("instagramStory");
  });

  it("opens the preview at once and fills it when the image is ready", async () => {
    const drawing = deferredBlob();
    renderStoryImageBlob.mockReturnValue(drawing.promise);
    const { result } = await renderStoryHook(publicEvent, true);

    act(() => result.current.menuItem?.onSelect?.());
    expect(result.current.preview.isOpen).toBe(true);
    expect(result.current.preview.blob).toBeNull();

    const drawnBlob = new Blob(["png"], { type: "image/png" });
    await actAndSettle(() => drawing.resolve(drawnBlob));
    expect(result.current.preview.blob).toBe(drawnBlob);
    expect(showToast).not.toHaveBeenCalled();
  });

  it("drops a render that finishes after the preview closed", async () => {
    const drawing = deferredBlob();
    renderStoryImageBlob.mockReturnValue(drawing.promise);
    const { result } = await renderStoryHook(publicEvent, true);

    act(() => result.current.menuItem?.onSelect?.());
    act(() => result.current.preview.close());
    await actAndSettle(() =>
      drawing.resolve(new Blob(["png"], { type: "image/png" })),
    );

    expect(result.current.preview.isOpen).toBe(false);
    expect(result.current.preview.blob).toBeNull();
    expect(showToast).not.toHaveBeenCalled();
  });

  it("drops a failure that arrives after the preview closed", async () => {
    const drawing = deferredBlob();
    renderStoryImageBlob.mockReturnValue(drawing.promise);
    const { result } = await renderStoryHook(publicEvent, true);

    act(() => result.current.menuItem?.onSelect?.());
    act(() => result.current.preview.close());
    await actAndSettle(() => drawing.reject(new Error("canvas")));

    expect(result.current.preview.isOpen).toBe(false);
    expect(showToast).not.toHaveBeenCalled();
  });

  it("shares one drawing between the menu opening and two picks", async () => {
    const drawing = deferredBlob();
    renderStoryImageBlob.mockReturnValue(drawing.promise);
    const { result } = await renderStoryHook(publicEvent, true);

    act(() => result.current.prepare());
    act(() => result.current.menuItem?.onSelect?.());
    act(() => result.current.menuItem?.onSelect?.());
    const drawnBlob = new Blob(["png"], { type: "image/png" });
    await actAndSettle(() => drawing.resolve(drawnBlob));

    expect(renderStoryImageBlob).toHaveBeenCalledTimes(1);
    expect(result.current.preview.blob).toBe(drawnBlob);
  });

  it("draws afresh once the printed details of the event change", async () => {
    renderStoryImageBlob.mockResolvedValue(
      new Blob(["png"], { type: "image/png" }),
    );
    const { result, rerender } = renderHook(
      ({ gathering }: { gathering: GatheringDetail }) =>
        useEventStoryShare(gathering, true),
      { wrapper, initialProps: { gathering: publicEvent } },
    );
    await awaitCatalog("gatherings");

    await actAndSettle(() => result.current.prepare());
    rerender({ gathering: { ...publicEvent, title: "Renamed supper" } });
    await actAndSettle(() => result.current.prepare());

    expect(renderStoryImageBlob).toHaveBeenCalledTimes(2);
  });

  it("closes the preview and names the cause when drawing fails", async () => {
    renderStoryImageBlob.mockRejectedValue(new Error("canvas"));
    const { result } = await renderStoryHook(publicEvent, true);

    await actAndSettle(() => result.current.menuItem?.onSelect?.());

    expect(result.current.preview.isOpen).toBe(false);
    expect(showToast).toHaveBeenCalledTimes(1);
    expect(showToast).toHaveBeenCalledWith(
      "Your browser could not draw the story image. Try again in a moment",
      "error",
    );
  });
});
