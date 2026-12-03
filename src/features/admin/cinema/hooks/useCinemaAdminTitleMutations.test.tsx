import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../../shared/api/client";
import { isCinemaErrorCode } from "../../../cinema/cinemaErrors.data";
import type {
  AdminCinemaCredit,
  AdminCinemaTitle,
} from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useReorderCinemaAdminCredits } from "./useCinemaAdminCreditMutations";
import {
  useRestoreCinemaAdminTitle,
  useTakeDownCinemaAdminTitle,
} from "./useCinemaAdminTitleMutations";

const api = vi.hoisted(() => ({
  takeDown: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
  restore: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
  reorder: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../api/cinemaAdminTitles.api", () => ({
  takeDownAdminCinemaTitle: (...args: unknown[]) => api.takeDown(...args),
  restoreAdminCinemaTitle: (...args: unknown[]) => api.restore(...args),
  reorderAdminCinemaCredits: (...args: unknown[]) => api.reorder(...args),
  createAdminCinemaTitle: vi.fn(),
  deleteAdminCinemaTitle: vi.fn(),
  publishAdminCinemaTitle: vi.fn(),
  unpublishAdminCinemaTitle: vi.fn(),
  updateAdminCinemaTitle: vi.fn(),
  addAdminCinemaCredit: vi.fn(),
  removeAdminCinemaCredit: vi.fn(),
  updateAdminCinemaCredit: vi.fn(),
}));

function creditOf(id: string, position: number): AdminCinemaCredit {
  return {
    id,
    role: "director",
    displayName: `Credit ${id}`,
    persona: null,
    isPersonaLinkable: false,
    position,
    identityTags: [],
  };
}

const TITLE: AdminCinemaTitle = {
  id: "title-1",
  slug: "salt-water",
  kind: "short",
  title: "Salt Water",
  format: "essay",
  status: "ready",
  coverImageUrl: null,
  durationSeconds: 900,
  publishedAt: "2026-11-01T00:00:00.000Z",
  removedAt: null,
  viewCount: 0,
  updatedAt: "2026-11-30T10:00:00.000Z",
  description: null,
  directorStatement: null,
  year: null,
  countries: [],
  spokenLanguages: [],
  moods: [],
  hasPhotosensitivityWarning: false,
  errorMessage: null,
  hasPendingReplacement: false,
  removedReasonCode: null,
  removedNote: null,
  removedBy: null,
  credits: [creditOf("a", 0), creditOf("b", 1), creditOf("c", 2)],
  contentNotes: [],
  captionTracks: [],
  sourceSubmissionId: null,
  createdAt: "2026-11-01T10:00:00.000Z",
};

const TITLE_KEY = cinemaAdminKeys.title(false, TITLE.id);

function setup(initial: AdminCinemaTitle = TITLE) {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  client.setQueryData(TITLE_KEY, initial);
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return { client, wrapper };
}

function refusal(code: string) {
  return new ApiError(409, "Conflict", { code });
}

describe("cinema admin title mutations", () => {
  beforeEach(() => {
    api.takeDown.mockReset();
    api.restore.mockReset();
    api.reorder.mockReset();
  });

  it("writes the taken-down film into the editor's cache", async () => {
    const takenDown: AdminCinemaTitle = {
      ...TITLE,
      removedAt: "2026-11-30T11:00:00.000Z",
      removedReasonCode: "rights_claim",
    };
    api.takeDown.mockResolvedValue(takenDown);
    const { client, wrapper } = setup();
    const { result } = renderHook(() => useTakeDownCinemaAdminTitle(TITLE.id), {
      wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({ reasonCode: "rights_claim" });
    });
    expect(api.takeDown).toHaveBeenCalledWith(TITLE.id, {
      reasonCode: "rights_claim",
    });
    expect(
      client.getQueryData<AdminCinemaTitle>(TITLE_KEY)?.removedReasonCode,
    ).toBe("rights_claim");
  });

  it("leaves the cache unchanged and surfaces the code when restore is refused", async () => {
    api.restore.mockRejectedValue(
      refusal("cinema_restore_filmmaker_withdrawn"),
    );
    const { client, wrapper } = setup({
      ...TITLE,
      removedAt: "2026-11-20T00:00:00.000Z",
      removedReasonCode: "filmmaker_withdrawn",
    });
    const before = client.getQueryData(TITLE_KEY);
    const { result } = renderHook(() => useRestoreCinemaAdminTitle(TITLE.id), {
      wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync().catch(() => undefined);
    });
    expect(client.getQueryData(TITLE_KEY)).toBe(before);
    // react-query hands the error state to the hook on its next notify
    // tick, which can land after the act above has returned.
    await waitFor(() =>
      expect(
        isCinemaErrorCode(
          result.current.error,
          "cinema_restore_filmmaker_withdrawn",
        ),
      ).toBe(true),
    );
  });

  it("rolls back an optimistic credit reorder on refusal", async () => {
    api.reorder.mockRejectedValue(refusal("cinema_credit_order_mismatch"));
    const { client, wrapper } = setup();
    const { result } = renderHook(
      () => useReorderCinemaAdminCredits(TITLE.id),
      {
        wrapper,
      },
    );
    await act(async () => {
      await result.current
        .mutateAsync({ creditIds: ["c", "a", "b"] })
        .catch(() => undefined);
    });
    const orderedIds = client
      .getQueryData<AdminCinemaTitle>(TITLE_KEY)
      ?.credits.map((credit) => credit.id);
    expect(orderedIds).toEqual(["a", "b", "c"]);
  });

  it("shows the new credit order at once while the server answers", async () => {
    let answerReorder: (title: AdminCinemaTitle) => void = () => undefined;
    api.reorder.mockReturnValue(
      new Promise<AdminCinemaTitle>((resolve) => {
        answerReorder = resolve;
      }),
    );
    const { client, wrapper } = setup();
    const { result } = renderHook(
      () => useReorderCinemaAdminCredits(TITLE.id),
      {
        wrapper,
      },
    );
    act(() => {
      result.current.mutate({ creditIds: ["c", "a", "b"] });
    });
    await vi.waitFor(() =>
      expect(
        client
          .getQueryData<AdminCinemaTitle>(TITLE_KEY)
          ?.credits.map((credit) => credit.id),
      ).toEqual(["c", "a", "b"]),
    );
    await act(async () => {
      answerReorder(TITLE);
      await Promise.resolve();
    });
  });
});
