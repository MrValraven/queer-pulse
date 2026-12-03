import { QueryClient } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { CinemaComingSoonClosing } from "./CinemaComingSoonClosing";

const mocks = vi.hoisted(() => ({
  loggedIn: true,
  requestState: { isKnown: true, hasPendingRequest: false },
  request: vi.fn<() => Promise<unknown>>(),
  cancel: vi.fn<() => Promise<void>>(),
}));

vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
    t: (key: string) => key,
  }),
}));
vi.mock("../../app/providers/authContext", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../app/providers/authContext")>()),
  useAuth: () => ({ loggedIn: mocks.loggedIn, checking: false, user: null }),
}));
vi.mock("./api/useCinemaAccess", () => ({
  useCinemaAccessRequestState: () => mocks.requestState,
}));
vi.mock("./api/useCinemaAccessRequest", async () => {
  const { useMutation } = await import("@tanstack/react-query");
  return {
    useRequestCinemaAccess: () =>
      useMutation({ mutationFn: () => mocks.request() }),
    useCancelCinemaAccessRequest: () =>
      useMutation({ mutationFn: () => mocks.cancel() }),
  };
});

const REQUEST_BUTTON = "cinema:access.teaser.requestCta";
const INVITE_LINK = "common:joinCta.label";
const CANCEL_BUTTON = "cinema:access.teaser.cancelCta";

function renderClosing() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <TestProviders queryClient={queryClient}>
      <CinemaComingSoonClosing />
    </TestProviders>,
  );
}

beforeEach(() => {
  mocks.loggedIn = true;
  mocks.requestState = { isKnown: true, hasPendingRequest: false };
  mocks.request.mockReset();
  mocks.cancel.mockReset();
  mocks.request.mockResolvedValue({ hasPendingRequest: true });
  mocks.cancel.mockResolvedValue(undefined);
});

afterEach(() => {
  localStorage.clear();
});

describe("CinemaComingSoonClosing", () => {
  it("offers Join QueerPulse to a signed-out visitor", async () => {
    mocks.loggedIn = false;
    renderClosing();
    expect(
      await screen.findByRole("link", { name: INVITE_LINK }),
    ).toHaveAttribute("href", "/auth/request-invite?from=cinema_landing");
    expect(screen.queryByRole("button", { name: REQUEST_BUTTON })).toBeNull();
  });

  it("offers Request Cinema access to a signed-in member without a request", async () => {
    renderClosing();
    const button = await screen.findByRole("button", { name: REQUEST_BUTTON });
    expect(screen.queryByRole("link", { name: INVITE_LINK })).toBeNull();
    fireEvent.click(button);
    await waitFor(() => expect(mocks.request).toHaveBeenCalledTimes(1));
    expect(
      await screen.findByText("cinema:access.teaser.requestSent"),
    ).toHaveAttribute("role", "status");
  });

  it("shows the on-list state with Cancel my request", async () => {
    mocks.requestState = { isKnown: true, hasPendingRequest: true };
    renderClosing();
    expect(
      await screen.findByText("cinema:access.teaser.onListTitle"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("cinema:access.teaser.onListBody"),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: REQUEST_BUTTON })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: CANCEL_BUTTON }));
    await waitFor(() => expect(mocks.cancel).toHaveBeenCalledTimes(1));
  });

  it("names the reason a request failed in an alert", async () => {
    mocks.request.mockRejectedValue(new Error("offline"));
    renderClosing();
    fireEvent.click(
      await screen.findByRole("button", { name: REQUEST_BUTTON }),
    );
    // TestProviders mounts the toast region, an empty role="alert" of its
    // own, so the failure line is found by its text and then checked for
    // the alert role.
    const failureLine = await screen.findByText(
      /cinema:access\.teaser\.requestFailed/,
    );
    expect(failureLine.closest('[role="alert"]')).not.toBeNull();
  });

  it("keeps the magazine and home links", async () => {
    renderClosing();
    expect(
      await screen.findByRole("link", {
        name: /cinema:comingSoon.magazineCta/,
      }),
    ).toHaveAttribute("href", "/magazine");
    expect(
      screen.getByRole("link", { name: /cinema:comingSoon.backHome/ }),
    ).toHaveAttribute("href", "/");
  });
});
