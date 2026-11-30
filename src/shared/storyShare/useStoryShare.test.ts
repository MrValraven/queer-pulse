import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { clearStoryBlobCache } from "./storyBlobCache";
import type { StoryShareCopy } from "./storyShare.types";
import { useStoryShare, type StoryShareOptions } from "./useStoryShare";

const showToast = vi.fn();
vi.mock("../components/feedback/useToast", () => ({
  useToast: () => ({ showToast }),
}));

const LINK = "https://app/events/pride-picnic";
const writeText = vi.fn<(text: string) => Promise<void>>();

const STORY_COPY: StoryShareCopy = {
  title: "Your Instagram story",
  sub: "Tap Share",
  subWhenDownloadOnly: "Download it first",
  alt: "Instagram story image for Pride Picnic",
  making: "Making your story image",
  ready: "Your story image is ready",
  linkCopiedShared: "Link copied for your sticker",
  downloadedLinkCopied: "Downloaded and link copied",
  linkCopyFailed: `Copy it from here: ${LINK}`,
  renderFailed: "Your browser could not draw the story image",
};

function stubNavigator(overrides: {
  canShare?: (data: ShareData) => boolean;
  share?: (data: ShareData) => Promise<void>;
}) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  Object.defineProperty(navigator, "canShare", {
    configurable: true,
    value: overrides.canShare,
  });
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: overrides.share,
  });
}

/** Answers `(pointer: coarse)` as a phone (coarse) or a computer (fine). The
 *  shared setup unstubs it after every test. */
function stubPointer(isCoarse: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: isCoarse && query.includes("pointer: coarse"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}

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

/** Runs `action` inside act and lets every pending promise settle. */
async function actAndSettle(action: () => void = () => {}) {
  await act(async () => {
    action();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
  });
}

function storyShareOptions(
  overrides: Partial<StoryShareOptions> = {},
): StoryShareOptions {
  return {
    cacheKey: "event-story:pride-picnic",
    render: vi.fn(() =>
      Promise.resolve(new Blob(["png"], { type: "image/png" })),
    ),
    fileNameStem: "pride-picnic",
    subjectTitle: "Pride Picnic",
    linkToCopy: LINK,
    menuLabel: "Instagram story",
    copy: STORY_COPY,
    ...overrides,
  };
}

function renderStoryShare(overrides: Partial<StoryShareOptions> = {}) {
  const options = storyShareOptions(overrides);
  return {
    options,
    ...renderHook(() => useStoryShare(options), { wrapper: TestProviders }),
  };
}

beforeEach(() => {
  clearStoryBlobCache();
  showToast.mockClear();
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  // A phone by default: one-tap needs a touch-first device.
  stubPointer(true);
});

afterEach(() => {
  Reflect.deleteProperty(navigator, "canShare");
  Reflect.deleteProperty(navigator, "share");
});

describe("useStoryShare", () => {
  it("offers no menu item when the cache key is null", () => {
    stubNavigator({});
    const { result } = renderStoryShare({ cacheKey: null });
    expect(result.current.menuItem).toBeNull();
  });

  it("renders once however often prepare runs", async () => {
    stubNavigator({});
    const { result, options } = renderStoryShare();

    await actAndSettle(() => {
      result.current.prepare();
      result.current.prepare();
    });
    await actAndSettle(() => result.current.prepare());

    expect(options.render).toHaveBeenCalledTimes(1);
  });

  it("copies the link and opens the share sheet inside the tap once the image is ready", async () => {
    const share = vi.fn((_data: ShareData) => Promise.resolve());
    stubNavigator({ canShare: () => true, share });
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    // No await between the tap and the checks: both calls ran inside it.
    result.current.menuItem?.onSelect();
    expect(writeText).toHaveBeenCalledWith(LINK);
    expect(share).toHaveBeenCalledTimes(1);
    const copyOrder =
      writeText.mock.invocationCallOrder[0] ?? Number.POSITIVE_INFINITY;
    const shareOrder =
      share.mock.invocationCallOrder[0] ?? Number.NEGATIVE_INFINITY;
    expect(copyOrder).toBeLessThan(shareOrder);
    const shareData = share.mock.calls[0]?.[0];
    expect(shareData?.title).toBe("Pride Picnic");
    expect(shareData?.files?.[0]?.name).toBe("pride-picnic-story.png");

    await actAndSettle();
    expect(result.current.preview.isOpen).toBe(false);
    expect(showToast).toHaveBeenCalledWith(
      STORY_COPY.linkCopiedShared,
      "success",
    );
  });

  it("toasts the link itself when the copy fails after a share", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    stubNavigator({ canShare: () => true, share: () => Promise.resolve() });
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    await actAndSettle(() => result.current.menuItem?.onSelect());

    expect(showToast).toHaveBeenCalledWith(
      STORY_COPY.linkCopyFailed,
      "info",
      expect.any(Number),
    );
  });

  it("opens the preview with a skeleton when the image is still drawing", async () => {
    const drawing = deferredBlob();
    const share = vi.fn((_data: ShareData) => Promise.resolve());
    stubNavigator({ canShare: () => true, share });
    const { result } = renderStoryShare({ render: () => drawing.promise });

    act(() => result.current.prepare());
    act(() => result.current.menuItem?.onSelect());

    expect(share).not.toHaveBeenCalled();
    expect(result.current.preview.isOpen).toBe(true);
    expect(result.current.preview.blob).toBeNull();

    const drawnBlob = new Blob(["png"], { type: "image/png" });
    await actAndSettle(() => drawing.resolve(drawnBlob));
    expect(result.current.preview.blob).toBe(drawnBlob);
  });

  it("opens the preview with the image on a browser that cannot share files", async () => {
    stubNavigator({});
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    act(() => result.current.menuItem?.onSelect());

    expect(result.current.preview.isOpen).toBe(true);
    expect(result.current.preview.blob).not.toBeNull();
    expect(writeText).not.toHaveBeenCalled();
  });

  it("opens the preview when the share sheet fails for a reason other than a dismissal", async () => {
    const refusal = Object.assign(new Error("Share refused"), {
      name: "NotAllowedError",
    });
    stubNavigator({
      canShare: () => true,
      share: () => Promise.reject(refusal),
    });
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    await actAndSettle(() => result.current.menuItem?.onSelect());

    expect(result.current.preview.isOpen).toBe(true);
    expect(result.current.preview.blob).not.toBeNull();
    expect(showToast).toHaveBeenCalledWith(
      "Sharing did not work. You can still download the image.",
      "error",
    );
  });

  it("shows nothing when the member dismisses the share sheet", async () => {
    const dismissal = Object.assign(new Error("Share canceled"), {
      name: "AbortError",
    });
    stubNavigator({
      canShare: () => true,
      share: () => Promise.reject(dismissal),
    });
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    await actAndSettle(() => result.current.menuItem?.onSelect());

    expect(result.current.preview.isOpen).toBe(false);
    expect(showToast).not.toHaveBeenCalled();
  });

  it("goes one-tap on a touch screen whose browser can share files", async () => {
    stubPointer(true);
    const share = vi.fn((_data: ShareData) => Promise.resolve());
    stubNavigator({ canShare: () => true, share });
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    await actAndSettle(() => result.current.menuItem?.onSelect());

    expect(share).toHaveBeenCalledTimes(1);
    expect(result.current.preview.isOpen).toBe(false);
  });

  it("opens the preview on a computer even when its browser can share files", async () => {
    stubPointer(false);
    const share = vi.fn((_data: ShareData) => Promise.resolve());
    stubNavigator({ canShare: () => true, share });
    const { result } = renderStoryShare();
    await actAndSettle(() => result.current.prepare());

    act(() => result.current.menuItem?.onSelect());

    expect(share).not.toHaveBeenCalled();
    expect(writeText).not.toHaveBeenCalled();
    expect(result.current.preview.isOpen).toBe(true);
    expect(result.current.preview.blob).not.toBeNull();
  });

  it("drops a share failure that arrives after the key changed", async () => {
    const refusal = Object.assign(new Error("Share refused"), {
      name: "NotAllowedError",
    });
    let rejectShare!: (cause: Error) => void;
    const share = vi.fn(
      (_data: ShareData) =>
        new Promise<void>((_resolve, reject) => {
          rejectShare = reject;
        }),
    );
    stubNavigator({ canShare: () => true, share });
    const options = storyShareOptions();
    const { result, rerender } = renderHook(
      ({ cacheKey }: { cacheKey: string }) =>
        useStoryShare({ ...options, cacheKey }),
      {
        wrapper: TestProviders,
        initialProps: { cacheKey: "event-story:pride-picnic" },
      },
    );
    await actAndSettle(() => result.current.prepare());

    act(() => result.current.menuItem?.onSelect());
    expect(share).toHaveBeenCalledTimes(1);
    rerender({ cacheKey: "event-story:pride-picnic-renamed" });
    await actAndSettle(() => rejectShare(refusal));

    expect(result.current.preview.isOpen).toBe(false);
    expect(showToast).not.toHaveBeenCalled();
  });

  it("serves a second hook instance with the same key from the cache", async () => {
    const share = vi.fn((_data: ShareData) => Promise.resolve());
    stubNavigator({ canShare: () => true, share });
    const first = renderStoryShare();
    await actAndSettle(() => first.result.current.prepare());

    const secondRender = vi.fn(() =>
      Promise.resolve(new Blob(["other"], { type: "image/png" })),
    );
    const second = renderStoryShare({ render: secondRender });
    second.result.current.prepare();
    second.result.current.menuItem?.onSelect();

    expect(secondRender).not.toHaveBeenCalled();
    expect(share).toHaveBeenCalledTimes(1);
    await actAndSettle();
  });

  it("closes the preview and names the cause when drawing fails", async () => {
    stubNavigator({});
    const { result } = renderStoryShare({
      render: () => Promise.reject(new Error("canvas")),
    });

    await actAndSettle(() => result.current.menuItem?.onSelect());

    expect(result.current.preview.isOpen).toBe(false);
    expect(showToast).toHaveBeenCalledWith(STORY_COPY.renderFailed, "error");
  });

  it("drops a drawing that finishes after the preview closed", async () => {
    const drawing = deferredBlob();
    stubNavigator({});
    const { result } = renderStoryShare({ render: () => drawing.promise });

    act(() => result.current.menuItem?.onSelect());
    act(() => result.current.preview.close());
    await actAndSettle(() =>
      drawing.resolve(new Blob(["png"], { type: "image/png" })),
    );

    expect(result.current.preview.isOpen).toBe(false);
    expect(result.current.preview.blob).toBeNull();
    expect(showToast).not.toHaveBeenCalled();
  });
});
