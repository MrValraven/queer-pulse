import {
  act,
  render,
  renderHook,
  screen,
  waitFor,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import {
  CINEMA_FEED_SOURCE_ID,
  getFeedMutes,
  type FeedMutedSource,
} from "./api/feedMutes.api";
import { useFeedMutes } from "./api/useFeedMutes";
import { FeedMutedSourcesPage } from "./FeedMutedSourcesPage";

const mocks = vi.hoisted(() => ({
  showToast: vi.fn(),
}));

/** Keys come back as themselves, followed by any values. */
vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
    t: (key: string, values?: Record<string, unknown>) =>
      values ? [key, ...Object.values(values).map(String)].join(" ") : key,
  }),
}));
vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: mocks.showToast }),
}));
vi.mock("./api/feedMutes.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./api/feedMutes.api")>()),
  getFeedMutes: vi.fn(),
  muteFeedSource: vi.fn(() => Promise.resolve({ muted: true })),
  unmuteFeedSource: vi.fn(() => Promise.resolve({ muted: false })),
}));

/** The server's own label and link differ from the catalog's on purpose, so
 *  the test proves the row reads the catalog and the Cinema route. */
const CINEMA_MUTE: FeedMutedSource = {
  sourceKind: "cinema",
  sourceId: CINEMA_FEED_SOURCE_ID,
  name: "label from the server",
  link: "",
  mutedAt: "2026-12-02T10:00:00.000Z",
};

beforeEach(() => {
  mocks.showToast.mockClear();
  vi.mocked(getFeedMutes).mockResolvedValue([CINEMA_MUTE]);
});

describe("FeedMutedSourcesPage with a Cinema mute", () => {
  it("labels the Cinema mute from the catalog and links to Cinema", async () => {
    render(
      <TestProviders>
        <FeedMutedSourcesPage />
      </TestProviders>,
    );
    const rowLink = await screen.findByRole("link", {
      name: "feed:cinema.sourceName",
    });
    expect(rowLink).toHaveAttribute("href", "/cinema");
    expect(screen.getByText(/feed:mute\.kind\.cinema/)).toBeInTheDocument();
    expect(screen.queryByText("label from the server")).toBeNull();
  });

  it("toasts the Cinema line on mute", async () => {
    vi.mocked(getFeedMutes).mockResolvedValue([]);
    const { result } = renderHook(() => useFeedMutes(), {
      wrapper: ({ children }) => <TestProviders>{children}</TestProviders>,
    });
    act(() => {
      result.current.mute({
        sourceKind: "cinema",
        sourceId: CINEMA_FEED_SOURCE_ID,
        name: "feed:cinema.sourceName",
      });
    });
    await waitFor(() =>
      expect(mocks.showToast).toHaveBeenCalledWith(
        "feed:cinema.mutedToast",
        "success",
      ),
    );
  });

  it("keeps the community toast for a community mute", async () => {
    vi.mocked(getFeedMutes).mockResolvedValue([]);
    const { result } = renderHook(() => useFeedMutes(), {
      wrapper: ({ children }) => <TestProviders>{children}</TestProviders>,
    });
    act(() => {
      result.current.mute({
        sourceKind: "community",
        sourceId: "community-1",
        name: "Book lovers",
      });
    });
    await waitFor(() =>
      expect(mocks.showToast).toHaveBeenCalledWith(
        "feed:mute.mutedToast Book lovers",
        "success",
      ),
    );
  });
});
