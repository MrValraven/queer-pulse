import { fireEvent, render, screen } from "@testing-library/react";
import { Navigate, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../app/routeMap";
import { TestProviders } from "../../test/TestProviders";
import type { PlatformStatusDTO } from "../../shared/api/platformStatus.api";
import { RequestInvitePage } from "./RequestInvitePage";
import type { RequestInviteLocationState } from "./requestInviteLocationState";
import {
  REQUEST_INVITE_DRAFT_KEY,
  type RequestInviteDraft,
} from "./useRequestInviteDraft";

/**
 * The request page's first screens: the "do you know a member?" chooser, the
 * member path, and how they give way to the closed notices and to a saved
 * draft. The platform status is mocked the way SignInPage.closed.test.tsx
 * does it; `status` starts undefined, which is the fail-open case.
 */
let status: Partial<PlatformStatusDTO> | undefined;
vi.mock("../../shared/api/usePlatformStatus", () => ({
  usePlatformStatus: () => ({ data: status }),
}));

const CHOOSER_QUESTION = "Do you know someone on QueerPulse?";

/**
 * Renders the page at its own path. With `routerState`, the page is reached
 * through a redirect that carries that state, the same way the homepage's
 * inline start navigates here.
 */
function renderPage(routerState?: RequestInviteLocationState) {
  return render(
    <TestProviders
      initialEntries={[routerState ? "/start" : routes.requestInvite]}
    >
      <Routes>
        <Route
          path="/start"
          element={
            <Navigate to={routes.requestInvite} state={routerState} replace />
          }
        />
        <Route path={routes.requestInvite} element={<RequestInvitePage />} />
      </Routes>
    </TestProviders>,
  );
}

describe("RequestInvitePage chooser", () => {
  beforeEach(() => {
    status = undefined;
    window.sessionStorage.clear();
  });
  afterEach(() => {
    window.sessionStorage.clear();
  });

  it("shows the chooser first", async () => {
    renderPage();

    expect(
      await screen.findByRole("heading", { name: CHOOSER_QUESTION }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Yes, I know a member" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Not yet" })).toBeInTheDocument();
  });

  it("greets by name from router state", async () => {
    renderPage({ requestInviteName: "Alex" });

    expect(
      await screen.findByRole("heading", {
        name: "Hi Alex, do you know someone on QueerPulse?",
      }),
    ).toBeInTheDocument();
  });

  it("Yes shows the fastest way in with the invite code button", async () => {
    renderPage();

    fireEvent.click(
      await screen.findByRole("button", { name: "Yes, I know a member" }),
    );

    expect(
      await screen.findByRole("heading", { name: "The fastest way in" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "I have an invite code" }),
    ).toHaveAttribute("href", routes.enterInviteCode);
    expect(
      screen.getByRole("button", { name: "Or ask us and name them" }),
    ).toBeInTheDocument();
  });

  it("Yes while signups are closed shows the paused copy and no invite code button", async () => {
    status = { registrationOpen: false, joinRequestsOpen: true };
    renderPage();

    fireEvent.click(
      await screen.findByRole("button", { name: "Yes, I know a member" }),
    );

    expect(
      await screen.findByText(/Invites from members are paused for now/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "You know someone here" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "I have an invite code" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Ask us and name them" }),
    ).toBeInTheDocument();
  });

  it("closed requests show the notice and no chooser", async () => {
    status = { joinRequestsOpen: false };
    renderPage();

    expect(
      await screen.findByText("Invite requests are paused"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: CHOOSER_QUESTION }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Yes, I know a member" }),
    ).not.toBeInTheDocument();
  });

  it("codes off shows the notice and no chooser", async () => {
    status = { emailCodeSignIn: false };
    renderPage();

    expect(
      await screen.findByText("Invite requests are paused for now"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: CHOOSER_QUESTION }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Yes, I know a member" }),
    ).not.toBeInTheDocument();
  });

  it("a saved draft skips the chooser", async () => {
    const savedDraft: RequestInviteDraft = {
      path: "guest",
      step: 2,
      first: "Alex",
      city: "",
      email: "alex@example.com",
      heardFrom: "A friend",
      socialProfile: "",
      mutual: "",
      why: "I want to find community.",
    };
    window.sessionStorage.setItem(
      REQUEST_INVITE_DRAFT_KEY,
      JSON.stringify(savedDraft),
    );
    const { container } = renderPage();

    expect(await screen.findByText("Step 2 of 3")).toBeInTheDocument();
    expect(
      container.querySelector<HTMLInputElement>("#ri-heard-from")!.value,
    ).toBe("A friend");
    expect(
      screen.queryByRole("heading", { name: CHOOSER_QUESTION }),
    ).not.toBeInTheDocument();
  });

  it("Not yet then Back returns to the chooser with the name kept", async () => {
    const { container } = renderPage({ requestInviteName: "Alex" });

    fireEvent.click(await screen.findByRole("button", { name: "Not yet" }));

    expect(
      await screen.findByRole("heading", { name: "About you" }),
    ).toBeInTheDocument();
    expect(container.querySelector<HTMLInputElement>("#ri-first")!.value).toBe(
      "Alex",
    );

    fireEvent.click(screen.getByRole("button", { name: "Back" }));

    expect(
      await screen.findByRole("heading", {
        name: "Hi Alex, do you know someone on QueerPulse?",
      }),
    ).toBeInTheDocument();
  });
});
