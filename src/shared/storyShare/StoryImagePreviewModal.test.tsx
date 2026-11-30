import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import {
  StoryImagePreviewModal,
  type StoryImagePreviewModalProps,
} from "./StoryImagePreviewModal";

const { downloadBlobFile } = vi.hoisted(() => ({ downloadBlobFile: vi.fn() }));
vi.mock("../lib/downloadBlob", () => ({ downloadBlobFile }));

const EVENT_LINK = "https://app/events/x";
const LINK_COPY_MESSAGES = {
  linkCopiedShared:
    "Event link copied. Paste it into a link sticker on your story",
  downloadedLinkCopied:
    "Story image downloaded and event link copied for a link sticker",
  linkCopyFailed: `Your browser blocked copying the event link. Copy it from here: ${EVENT_LINK}`,
};
const ANNOUNCEMENTS = {
  making: "Making your story image",
  ready: "Your story image is ready",
};
const writeText = vi.fn<(text: string) => Promise<void>>();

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

/** Answers width queries as a window `width` px wide, decimals included
 *  (the sheet query reads 719.98px). */
function mockViewport(width: number) {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => {
    const maxWidth = /\(max-width: ([\d.]+)px\)/.exec(query);
    const minWidth = /\(min-width: ([\d.]+)px\)/.exec(query);
    const isMatch = maxWidth
      ? width <= Number(maxWidth[1])
      : minWidth
        ? width >= Number(minWidth[1])
        : false;
    return {
      matches: isMatch,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    };
  });
}

async function renderModal({
  blob = new Blob(["png"], { type: "image/png" }),
  linkToCopy,
  subWhenDownloadOnly,
}: {
  blob?: Blob | null;
  linkToCopy?: string;
  subWhenDownloadOnly?: string;
}) {
  const baseProps: StoryImagePreviewModalProps = {
    blob,
    fileNameStem: "x",
    subjectTitle: "Pride Picnic",
    title: "Your Instagram story",
    sub: "Tap Share",
    subWhenDownloadOnly,
    alt: "Instagram story image for Pride Picnic",
    ...ANNOUNCEMENTS,
    onClose: vi.fn(),
  };
  // The link and its toasts come together, or the host flow has neither.
  const modalProps: StoryImagePreviewModalProps = linkToCopy
    ? { ...baseProps, linkToCopy, linkCopyMessages: LINK_COPY_MESSAGES }
    : baseProps;
  const view = render(
    <TestProviders>
      <StoryImagePreviewModal {...modalProps} />
    </TestProviders>,
  );
  await awaitCatalog("gatherings");
  return view;
}

beforeEach(() => {
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  downloadBlobFile.mockReset();
  URL.createObjectURL = vi.fn(() => "blob:story");
  URL.revokeObjectURL = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
  Reflect.deleteProperty(navigator, "canShare");
  Reflect.deleteProperty(navigator, "share");
});

describe("StoryImagePreviewModal", () => {
  it("shows only Download when the browser cannot share files, and Download copies the link", async () => {
    stubNavigator({});
    await renderModal({ linkToCopy: EVENT_LINK });

    expect(screen.queryByRole("button", { name: /Share/ })).toBeNull();
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: /Download/ }));
    });

    expect(downloadBlobFile).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(EVENT_LINK);
    expect(
      await screen.findByText(
        "Story image downloaded and event link copied for a link sticker",
      ),
    ).toBeTruthy();
  });

  it("starts the link copy before the share sheet resolves", async () => {
    const pendingShare = new Promise<void>(() => {});
    const share = vi.fn(() => pendingShare);
    stubNavigator({ canShare: () => true, share });
    await renderModal({ linkToCopy: EVENT_LINK });

    act(() => {
      fireEvent.click(screen.getByRole("button", { name: /Share/ }));
    });

    expect(share).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(EVENT_LINK);
    // A missing call falls back to a value that makes the comparison fail.
    const copyOrder =
      writeText.mock.invocationCallOrder[0] ?? Number.POSITIVE_INFINITY;
    const shareOrder =
      share.mock.invocationCallOrder[0] ?? Number.NEGATIVE_INFINITY;
    expect(copyOrder).toBeLessThan(shareOrder);
  });

  it("shows the skeleton and disables both actions while the image is drawing", async () => {
    stubNavigator({ canShare: () => true, share: vi.fn() });
    await renderModal({ blob: null, linkToCopy: EVENT_LINK });

    expect(screen.getByText("Making your story image")).toBeTruthy();
    expect(screen.queryByRole("img")).toBeNull();
    const download = screen.getByRole("button", { name: /Download/ });
    expect(download.getAttribute("aria-disabled")).toBe("true");
    expect(
      screen
        .getByRole("button", { name: /Share/ })
        .getAttribute("aria-disabled"),
    ).toBe("true");

    fireEvent.click(download);
    expect(downloadBlobFile).not.toHaveBeenCalled();
    expect(writeText).not.toHaveBeenCalled();
  });

  it("toasts the link itself when the browser refuses the copy", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    stubNavigator({});
    await renderModal({ linkToCopy: EVENT_LINK });

    act(() => {
      fireEvent.click(screen.getByRole("button", { name: /Download/ }));
    });

    expect(
      await screen.findByText(
        `Your browser blocked copying the event link. Copy it from here: ${EVENT_LINK}`,
      ),
    ).toBeTruthy();
  });

  it("keeps the host flow unchanged without linkToCopy", async () => {
    stubNavigator({});
    await renderModal({});

    fireEvent.click(screen.getByRole("button", { name: /Download/ }));

    expect(downloadBlobFile).toHaveBeenCalledTimes(1);
    expect(await screen.findByText("Story image downloaded")).toBeTruthy();
    expect(writeText).not.toHaveBeenCalled();
  });

  it("hides the footer Close on a phone sheet when Share shows, leaving the head X", async () => {
    mockViewport(375);
    stubNavigator({ canShare: () => true, share: vi.fn() });
    await renderModal({ linkToCopy: EVENT_LINK });

    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(1);
    expect(screen.getByRole("button", { name: /Share/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Download/ })).toBeTruthy();
  });

  it("keeps the footer Close on a phone sheet when only Download shows", async () => {
    mockViewport(375);
    stubNavigator({});
    await renderModal({ linkToCopy: EVENT_LINK });

    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(2);
  });

  it("keeps the footer Close at desktop width when Share shows", async () => {
    mockViewport(1280);
    stubNavigator({ canShare: () => true, share: vi.fn() });
    await renderModal({ linkToCopy: EVENT_LINK });

    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(2);
  });

  it("shows the download-only sub when the browser cannot share files", async () => {
    stubNavigator({});
    await renderModal({
      linkToCopy: EVENT_LINK,
      subWhenDownloadOnly: "Download it first",
    });

    expect(screen.getByText("Download it first")).toBeTruthy();
    expect(screen.queryByText("Tap Share")).toBeNull();
  });

  it("shows the regular sub when Share is available", async () => {
    stubNavigator({ canShare: () => true, share: vi.fn() });
    await renderModal({
      linkToCopy: EVENT_LINK,
      subWhenDownloadOnly: "Download it first",
    });

    expect(screen.getByText("Tap Share")).toBeTruthy();
    expect(screen.queryByText("Download it first")).toBeNull();
  });

  it("makes Share the focused primary and Download a ghost when the browser can share files", async () => {
    stubNavigator({ canShare: () => true, share: vi.fn() });
    await renderModal({ linkToCopy: EVENT_LINK });

    const share = screen.getByRole("button", { name: /Share/ });
    const download = screen.getByRole("button", { name: /Download/ });
    expect(share.className).toMatch(/primary/);
    expect(share.className).not.toMatch(/ghost/);
    expect(download.className).toMatch(/ghost/);
    expect(download.className).not.toMatch(/primary/);
    expect(document.activeElement).toBe(share);
  });

  it("keeps Download the focused primary when only Download shows", async () => {
    stubNavigator({});
    await renderModal({ linkToCopy: EVENT_LINK });

    const download = screen.getByRole("button", { name: /Download/ });
    expect(download.className).toMatch(/primary/);
    expect(document.activeElement).toBe(download);
  });

  it("announces that the image is ready when it arrives after the dialog opened", async () => {
    stubNavigator({});
    const view = await renderModal({ blob: null });
    expect(screen.getByText("Making your story image")).toBeTruthy();

    view.rerender(
      <TestProviders>
        <StoryImagePreviewModal
          blob={new Blob(["png"], { type: "image/png" })}
          fileNameStem="x"
          subjectTitle="Pride Picnic"
          title="Your Instagram story"
          sub="Tap Share"
          alt="Instagram story image for Pride Picnic"
          {...ANNOUNCEMENTS}
          onClose={vi.fn()}
        />
      </TestProviders>,
    );

    expect(await screen.findByText("Your story image is ready")).toBeTruthy();
    expect(screen.queryByText("Making your story image")).toBeNull();
  });

  it("announces nothing when the image was there from the start", async () => {
    stubNavigator({});
    await renderModal({});

    expect(screen.queryByText("Your story image is ready")).toBeNull();
    expect(screen.queryByText("Making your story image")).toBeNull();
  });
});
