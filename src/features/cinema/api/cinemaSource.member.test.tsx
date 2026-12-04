import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import {
  createCinemaSubmission,
  getCinemaSubmissionTerms,
  getMyCinemaCredits,
  getMyCinemaSubmissions,
  removeMyCinemaCredit,
  setCinemaCreditIdentityTags,
  setCinemaSubmissionScreener,
  withdrawCinemaSubmission,
} from "./cinema.api";
import type {
  CinemaMyCredit,
  CinemaSubmissionMine,
  CreateCinemaSubmissionBody,
} from "./cinema.types";
import {
  DEMO_CINEMA_MY_CREDITS,
  DEMO_CINEMA_OPEN_CALLS,
  DEMO_CINEMA_SUBMISSIONS,
  DEMO_CINEMA_TERMS,
} from "./cinemaDemo.data";
import { cinemaQueryKeys } from "./cinemaQueryKeys";
import type { CinemaSource, CinemaSourceEnv } from "./cinemaSource";
import { demoCinemaCredits, httpCinemaCredits } from "./source/credits";
import {
  demoCinemaSubmissions,
  httpCinemaSubmissions,
} from "./source/submissions";
import {
  useMyCinemaCredits,
  useRemoveMyCredit,
  useSetCreditIdentityTags,
} from "./useCinemaCredits";
import { CinemaSourceProvider } from "./useCinemaSource";
import {
  useCinemaSubmissionTerms,
  useCreateCinemaSubmission,
  useMyCinemaSubmissions,
  useSetCinemaSubmissionScreener,
  useWithdrawCinemaSubmission,
} from "./useCinemaSubmissions";

// The seam still reads the demo flag when a provider injects the source.
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("./cinema.api");

const KNOWN_SUBMISSION = DEMO_CINEMA_SUBMISSIONS[0]!;
const KNOWN_CREDIT = DEMO_CINEMA_MY_CREDITS[0]!;
const KNOWN_OPEN_CALL = DEMO_CINEMA_OPEN_CALLS[0]!;
const UNKNOWN_ID = "nobody-sent-this";

const BODY: CreateCinemaSubmissionBody = {
  openCallId: KNOWN_OPEN_CALL.id,
  title: "Mar de Dentro",
  directorName: "Rita Sá",
  runtimeMinutes: 18,
  format: "documentary",
  synopsis: "Two sisters, one house, one summer.",
  captionAvailability: "have",
  filmDelivery: "upload",
  screenerUrl: "https://example.test/screener",
  rightsConfirmed: true,
  termsVersion: "cinema-screening-2026-11",
};

function freshEnv(): CinemaSourceEnv {
  return { queryClient: new QueryClient() };
}

async function expectApiNotFound(write: Promise<unknown>, code: string) {
  const error = await write.then(
    () => null,
    (caught: unknown) => caught,
  );
  expect(error).toBeInstanceOf(ApiError);
  expect(error).toMatchObject({ status: 404, message: code, data: { code } });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("demo Cinema submissions", () => {
  it("answers the terms and the list from the fixtures", async () => {
    const submissions = demoCinemaSubmissions(freshEnv());
    await expect(submissions.readSubmissionTerms()).resolves.toBe(
      DEMO_CINEMA_TERMS,
    );
    await expect(submissions.readMySubmissions()).resolves.toBe(
      DEMO_CINEMA_SUBMISSIONS,
    );
  });

  it("answers a submit with a received row naming the open call", async () => {
    const created =
      await demoCinemaSubmissions(freshEnv()).createSubmission(BODY);
    expect(created).toMatchObject({
      status: "received",
      title: BODY.title,
      format: BODY.format,
      openCall: {
        id: KNOWN_OPEN_CALL.id,
        slug: KNOWN_OPEN_CALL.slug,
        title: KNOWN_OPEN_CALL.title,
      },
      persona: null,
      hasScreenerLink: true,
    });
    expect(created.id.startsWith("demo-")).toBe(true);
    expect(created.video.status).toBe("awaiting_upload");
  });

  it("withdraws and sets a screener on the cached row first", async () => {
    const env = freshEnv();
    const cachedRow: CinemaSubmissionMine = {
      ...KNOWN_SUBMISSION,
      title: "Cached title",
    };
    env.queryClient.setQueryData(cinemaQueryKeys.submissionsMine(true), [
      cachedRow,
    ]);
    const submissions = demoCinemaSubmissions(env);
    await expect(
      submissions.withdrawSubmission(KNOWN_SUBMISSION.id),
    ).resolves.toEqual({ ...cachedRow, status: "withdrawn" });
    await expect(
      submissions.setSubmissionScreener(
        KNOWN_SUBMISSION.id,
        "https://example.test/link",
      ),
    ).resolves.toEqual({ ...cachedRow, hasScreenerLink: true });
  });

  it("falls back to the fixture row with nothing cached", async () => {
    const submissions = demoCinemaSubmissions(freshEnv());
    await expect(
      submissions.withdrawSubmission(KNOWN_SUBMISSION.id),
    ).resolves.toEqual({ ...KNOWN_SUBMISSION, status: "withdrawn" });
    await expect(
      submissions.setSubmissionScreener(
        KNOWN_SUBMISSION.id,
        "https://example.test/link",
      ),
    ).resolves.toEqual({ ...KNOWN_SUBMISSION, hasScreenerLink: true });
  });

  it("rejects an unknown submission with the API's 404", async () => {
    const submissions = demoCinemaSubmissions(freshEnv());
    await expectApiNotFound(
      submissions.withdrawSubmission(UNKNOWN_ID),
      "cinema_submission_not_found",
    );
    await expectApiNotFound(
      submissions.setSubmissionScreener(UNKNOWN_ID, "https://example.test"),
      "cinema_submission_not_found",
    );
  });

  it("lands a write on an unread list on the fixtures", () => {
    expect(demoCinemaSubmissions(freshEnv()).submissionsBeforeFirstRead()).toBe(
      DEMO_CINEMA_SUBMISSIONS,
    );
  });
});

describe("demo Cinema credits", () => {
  it("answers the list from the fixtures", async () => {
    await expect(demoCinemaCredits(freshEnv()).readMyCredits()).resolves.toBe(
      DEMO_CINEMA_MY_CREDITS,
    );
  });

  it("acts on the cached row first", async () => {
    const env = freshEnv();
    const cachedRow: CinemaMyCredit = {
      ...KNOWN_CREDIT,
      displayName: "Cached name",
    };
    env.queryClient.setQueryData(cinemaQueryKeys.creditsMine(true), [
      cachedRow,
    ]);
    const credits = demoCinemaCredits(env);
    await expect(
      credits.setCreditIdentityTags(KNOWN_CREDIT.id, ["bi", "gay"]),
    ).resolves.toEqual({ ...cachedRow, identityTags: ["bi", "gay"] });
    await expect(credits.removeCredit(KNOWN_CREDIT.id)).resolves.toBe(
      undefined,
    );
  });

  it("falls back to the fixture row with nothing cached", async () => {
    const credits = demoCinemaCredits(freshEnv());
    await expect(
      credits.setCreditIdentityTags(KNOWN_CREDIT.id, []),
    ).resolves.toEqual({ ...KNOWN_CREDIT, identityTags: [] });
    await expect(credits.removeCredit(KNOWN_CREDIT.id)).resolves.toBe(
      undefined,
    );
  });

  it("rejects an unknown credit with the API's 404", async () => {
    const credits = demoCinemaCredits(freshEnv());
    await expectApiNotFound(
      credits.setCreditIdentityTags(UNKNOWN_ID, ["bi"]),
      "cinema_credit_not_found",
    );
    await expectApiNotFound(
      credits.removeCredit(UNKNOWN_ID),
      "cinema_credit_not_found",
    );
  });
});

describe("live Cinema submissions and credits forward to the API", () => {
  const signal = new AbortController().signal;

  it("passes every submissions argument and the signal through", async () => {
    const submissions = httpCinemaSubmissions(freshEnv());
    vi.mocked(getCinemaSubmissionTerms).mockResolvedValue(DEMO_CINEMA_TERMS);
    await expect(submissions.readSubmissionTerms(signal)).resolves.toBe(
      DEMO_CINEMA_TERMS,
    );
    expect(getCinemaSubmissionTerms).toHaveBeenCalledWith(signal);

    await submissions.readMySubmissions(signal);
    expect(getMyCinemaSubmissions).toHaveBeenCalledWith(signal);
    await submissions.createSubmission(BODY);
    expect(createCinemaSubmission).toHaveBeenCalledWith(BODY);
    await submissions.withdrawSubmission("s1");
    expect(withdrawCinemaSubmission).toHaveBeenCalledWith("s1");
    await submissions.setSubmissionScreener("s1", "https://example.test");
    expect(setCinemaSubmissionScreener).toHaveBeenCalledWith("s1", {
      screenerUrl: "https://example.test",
    });
  });

  it("leaves an unread list unread", () => {
    expect(
      httpCinemaSubmissions(freshEnv()).submissionsBeforeFirstRead(),
    ).toBeUndefined();
  });

  it("passes every credits argument and the signal through", async () => {
    const credits = httpCinemaCredits(freshEnv());
    vi.mocked(getMyCinemaCredits).mockResolvedValue(DEMO_CINEMA_MY_CREDITS);
    await expect(credits.readMyCredits(signal)).resolves.toBe(
      DEMO_CINEMA_MY_CREDITS,
    );
    expect(getMyCinemaCredits).toHaveBeenCalledWith(signal);

    await credits.setCreditIdentityTags("c1", ["bi", "gay"]);
    expect(setCinemaCreditIdentityTags).toHaveBeenCalledWith("c1", {
      identityTags: ["bi", "gay"],
    });
    vi.mocked(removeMyCinemaCredit).mockResolvedValue(undefined);
    await expect(credits.removeCredit("c1")).resolves.toBeUndefined();
    expect(removeMyCinemaCredit).toHaveBeenCalledWith("c1");
  });
});

function stubSource(scope: CinemaSource["scope"]): CinemaSource {
  const isDemoScope = scope === "demo";
  const partialSource: Partial<CinemaSource> = {
    scope,
    capabilities: {
      isServerKept: !isDemoScope,
      hasShowcasePages: isDemoScope,
    },
    readSubmissionTerms: vi.fn(() => Promise.resolve(DEMO_CINEMA_TERMS)),
    readMySubmissions: vi.fn(() => Promise.resolve(DEMO_CINEMA_SUBMISSIONS)),
    createSubmission: vi.fn(() =>
      Promise.resolve({ ...KNOWN_SUBMISSION, id: "created-row" }),
    ),
    withdrawSubmission: vi.fn((id: string) =>
      Promise.resolve({
        ...KNOWN_SUBMISSION,
        id,
        status: "withdrawn" as const,
      }),
    ),
    setSubmissionScreener: vi.fn((submissionId: string) =>
      Promise.resolve({
        ...KNOWN_SUBMISSION,
        id: submissionId,
        hasScreenerLink: true,
      }),
    ),
    submissionsBeforeFirstRead: () =>
      isDemoScope ? DEMO_CINEMA_SUBMISSIONS : undefined,
    readMyCredits: vi.fn(() => Promise.resolve(DEMO_CINEMA_MY_CREDITS)),
    setCreditIdentityTags: vi.fn(
      (creditId: string, identityTags: CinemaMyCredit["identityTags"]) =>
        Promise.resolve({ ...KNOWN_CREDIT, id: creditId, identityTags }),
    ),
    removeCredit: vi.fn(() => Promise.resolve()),
  };
  return partialSource as CinemaSource;
}

function setup(source: CinemaSource) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <CinemaSourceProvider source={source}>{children}</CinemaSourceProvider>
    </QueryClientProvider>
  );
  const cachedKeys = () =>
    queryClient
      .getQueryCache()
      .getAll()
      .map((query) => query.queryKey);
  const observerOptionsOf = (queryKey: readonly unknown[]) =>
    queryClient.getQueryCache().find({ queryKey })?.observers[0]?.options;
  return { queryClient, wrapper, cachedKeys, observerOptionsOf };
}

describe.each(["demo", "live"] as const)(
  "Cinema member hooks, %s scope",
  (scope) => {
    const isDemoMode = scope === "demo";

    it("keys the terms, submissions and credits as before", async () => {
      const source = stubSource(scope);
      const { wrapper, cachedKeys } = setup(source);
      const { result } = renderHook(
        () => ({
          terms: useCinemaSubmissionTerms(),
          submissions: useMyCinemaSubmissions(),
          credits: useMyCinemaCredits(),
        }),
        { wrapper },
      );
      await waitFor(() => expect(result.current.credits.isSuccess).toBe(true));
      expect(result.current.terms.data).toBe(DEMO_CINEMA_TERMS);
      expect(source.readMySubmissions).toHaveBeenCalledWith(
        expect.any(AbortSignal),
      );
      expect(cachedKeys()).toEqual([
        cinemaQueryKeys.terms(isDemoMode),
        cinemaQueryKeys.submissionsMine(isDemoMode),
        cinemaQueryKeys.creditsMine(isDemoMode),
      ]);
    });

    it("polls and goes stale only when the source is server kept", () => {
      const { wrapper, observerOptionsOf } = setup(stubSource(scope));
      renderHook(
        () => ({
          submissions: useMyCinemaSubmissions(),
          credits: useMyCinemaCredits(),
        }),
        { wrapper },
      );
      const submissionsOptions = observerOptionsOf(
        cinemaQueryKeys.submissionsMine(isDemoMode),
      );
      const creditsOptions = observerOptionsOf(
        cinemaQueryKeys.creditsMine(isDemoMode),
      );
      if (isDemoMode) {
        expect(submissionsOptions?.staleTime).toBe(Infinity);
        expect(submissionsOptions?.refetchInterval).toBe(false);
        expect(creditsOptions?.staleTime).toBe(Infinity);
      } else {
        expect(submissionsOptions?.staleTime).toBeUndefined();
        expect(typeof submissionsOptions?.refetchInterval).toBe("function");
        expect(creditsOptions?.staleTime).toBeUndefined();
      }
    });

    it("seeds an unread list per adapter after a submit", async () => {
      const source = stubSource(scope);
      const { queryClient, wrapper } = setup(source);
      const { result } = renderHook(() => useCreateCinemaSubmission(), {
        wrapper,
      });
      let created: CinemaSubmissionMine | undefined;
      await act(async () => {
        created = await result.current.mutateAsync(BODY);
      });
      expect(source.createSubmission).toHaveBeenCalledWith(BODY);
      expect(
        queryClient.getQueryData(cinemaQueryKeys.submissionsMine(isDemoMode)),
      ).toEqual(isDemoMode ? [created, ...DEMO_CINEMA_SUBMISSIONS] : undefined);
    });

    it("seeds an unread list per adapter after a screener link", async () => {
      const source = stubSource(scope);
      const { queryClient, wrapper } = setup(source);
      const { result } = renderHook(() => useSetCinemaSubmissionScreener(), {
        wrapper,
      });
      let updated: CinemaSubmissionMine | undefined;
      await act(async () => {
        updated = await result.current.mutateAsync({
          submissionId: KNOWN_SUBMISSION.id,
          screenerUrl: "https://example.test/link",
        });
      });
      expect(source.setSubmissionScreener).toHaveBeenCalledWith(
        KNOWN_SUBMISSION.id,
        "https://example.test/link",
      );
      expect(
        queryClient.getQueryData(cinemaQueryKeys.submissionsMine(isDemoMode)),
      ).toEqual(
        isDemoMode
          ? DEMO_CINEMA_SUBMISSIONS.map((row) =>
              row.id === updated?.id ? updated : row,
            )
          : undefined,
      );
    });

    it("refreshes the hub, browse, titles and made here after a withdraw", async () => {
      const source = stubSource(scope);
      const { queryClient, wrapper } = setup(source);
      const invalidate = vi.spyOn(queryClient, "invalidateQueries");
      const { result } = renderHook(() => useWithdrawCinemaSubmission(), {
        wrapper,
      });
      await act(async () => {
        await result.current.mutateAsync(KNOWN_SUBMISSION.id);
      });
      expect(source.withdrawSubmission).toHaveBeenCalledWith(
        KNOWN_SUBMISSION.id,
      );
      expect(invalidate.mock.calls.map(([filters]) => filters)).toEqual([
        { queryKey: cinemaQueryKeys.home(isDemoMode) },
        { queryKey: ["cinema", "titles"] },
        { queryKey: cinemaQueryKeys.titlePrefix },
        { queryKey: cinemaQueryKeys.madeHere(isDemoMode) },
      ]);
    });

    it("sends each identity tag once", async () => {
      const source = stubSource(scope);
      const { wrapper } = setup(source);
      const { result } = renderHook(() => useSetCreditIdentityTags(), {
        wrapper,
      });
      await act(async () => {
        await result.current.mutateAsync({
          creditId: KNOWN_CREDIT.id,
          identityTags: ["bi", "bi", "gay"],
        });
      });
      expect(source.setCreditIdentityTags).toHaveBeenCalledWith(
        KNOWN_CREDIT.id,
        ["bi", "gay"],
      );
    });

    it("drops a removed credit and refreshes what reads credits", async () => {
      const source = stubSource(scope);
      const { queryClient, wrapper } = setup(source);
      const creditsKey = cinemaQueryKeys.creditsMine(isDemoMode);
      queryClient.setQueryData(creditsKey, DEMO_CINEMA_MY_CREDITS);
      const invalidate = vi.spyOn(queryClient, "invalidateQueries");
      const { result } = renderHook(() => useRemoveMyCredit(), { wrapper });
      await act(async () => {
        await result.current.mutateAsync({ creditId: KNOWN_CREDIT.id });
      });
      expect(source.removeCredit).toHaveBeenCalledWith(KNOWN_CREDIT.id);
      expect(queryClient.getQueryData(creditsKey)).toEqual(
        DEMO_CINEMA_MY_CREDITS.filter((row) => row.id !== KNOWN_CREDIT.id),
      );
      expect(invalidate.mock.calls.map(([filters]) => filters)).toEqual([
        { queryKey: cinemaQueryKeys.titlePrefix },
        { queryKey: cinemaQueryKeys.home(isDemoMode) },
        { queryKey: ["cinema", "filmmaker"] },
        { queryKey: ["cinema", "titles"] },
      ]);
    });
  },
);
