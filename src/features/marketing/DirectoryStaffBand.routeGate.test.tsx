import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MemberRole } from "../auth/api/auth.api";
import { I18nProvider } from "../../app/providers/I18nProvider";
import { awaitCatalog } from "../../test/awaitCatalog";
import { DIRECTORY_PLACES, type DirectoryPlace } from "./directoryPlaces";
import { DirectoryStaffBand } from "./DirectoryStaffBand";

interface ViewerMocks {
  authRole: MemberRole | null;
  grantedStaffRoles: string[];
}

const mocks: ViewerMocks = vi.hoisted(() => ({
  authRole: null,
  grantedStaffRoles: [],
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../app/providers/authContext", () => ({
  useAuth: () => ({
    role: mocks.authRole,
    staffRoles: mocks.grantedStaffRoles,
  }),
}));

afterEach(() => {
  mocks.authRole = null;
  mocks.grantedStaffRoles = [];
});

const listing: DirectoryPlace = {
  ...DIRECTORY_PLACES[0]!,
  ref: "QPL-2026-0007",
  safeSpaceStatus: "verified",
  safeSpaceTier: 2,
  isUnclaimed: true,
};

async function renderBand() {
  const view = render(
    <MemoryRouter>
      <I18nProvider>
        <DirectoryStaffBand place={listing} onEnterVisitorView={() => {}} />
      </I18nProvider>
    </MemoryRouter>,
  );
  await awaitCatalog("marketing");
  return view;
}

describe("DirectoryStaffBand follows the route gate", () => {
  it("shows a moderator without the directory grant the band and the queue link", async () => {
    mocks.authRole = "moderator";
    await renderBand();
    expect(
      await screen.findByRole("link", { name: /open in listings queue/i }),
    ).toHaveAttribute("href", expect.stringContaining("/admin/listings?q="));
    expect(
      screen.getByRole("link", { name: /safe-space review/i }),
    ).toHaveAttribute("href", "/admin/safe-spaces");
    expect(screen.queryByRole("link", { name: /edit listing/i })).toBeNull();
    expect(
      screen.getByRole("button", { name: /view as visitor/i }),
    ).toBeInTheDocument();
  });

  it("shows an admin the band with the edit link on an ownerless listing", async () => {
    mocks.authRole = "admin";
    await renderBand();
    expect(
      await screen.findByRole("link", { name: /edit listing/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /open in listings queue/i }),
    ).toBeInTheDocument();
  });

  it("keeps the band for a directory moderator grant holder who is a member", async () => {
    mocks.authRole = "member";
    mocks.grantedStaffRoles = ["directory_moderator"];
    await renderBand();
    expect(
      await screen.findByRole("link", { name: /open in listings queue/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /edit listing/i })).toBeNull();
  });

  it("shows a plain member no band", async () => {
    mocks.authRole = "member";
    await renderBand();
    expect(screen.queryByText(/moderator view/i)).toBeNull();
    expect(
      screen.queryByRole("link", { name: /open in listings queue/i }),
    ).toBeNull();
  });
});
