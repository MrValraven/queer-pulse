import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { AdminMemberCinemaAccessLine } from "./AdminMemberCinemaAccessLine";
import { resetCinemaAdminDemoStateForTests } from "./cinema/demo/cinemaAdminDemoStore";

// The demo read never fails, so a test that needs a failed first load sets
// this override; every other test reads the real hook.
const accessOverride = vi.hoisted(() => ({
  current: null as Record<string, unknown> | null,
}));

vi.mock("./cinema/hooks/useAdminMemberCinemaAccess", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("./cinema/hooks/useAdminMemberCinemaAccess")
    >();
  return {
    ...actual,
    useAdminMemberCinemaAccess: (memberId: string) => {
      const realQuery = actual.useAdminMemberCinemaAccess(memberId);
      return accessOverride.current ?? realQuery;
    },
  };
});

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
});

afterEach(() => {
  accessOverride.current = null;
});

const lineFor = (memberId: string) => (
  <TestProviders>
    <AdminMemberCinemaAccessLine memberId={memberId} />
  </TestProviders>
);

function renderLine(memberId: string) {
  return render(lineFor(memberId));
}

describe("AdminMemberCinemaAccessLine (demo)", () => {
  it("renders nothing until the grant is read", async () => {
    renderLine("sofia");
    // The first paint is the pending read: no row, so "Not granted" never
    // flashes for a member who holds the grant.
    expect(screen.queryByText("Not granted")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(
      await screen.findByText(/^Granted by Inês Martins on /),
    ).toBeInTheDocument();
  });

  it("names who granted access, and revokes it only after the confirm", async () => {
    renderLine("sofia");
    expect(
      await screen.findByText(/^Granted by Inês Martins on /),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "Revoke Cinema access" }),
    );
    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByText("Revoke Cinema access?"),
    ).toBeInTheDocument();
    expect(screen.getByText(/Granted by Inês Martins/)).toBeInTheDocument();
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Revoke Cinema access" }),
    );
    expect(await screen.findByText("Not granted")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Grant Cinema access" }),
    ).toBeInTheDocument();
  });

  it("shows no access for a member without a grant, and grants it in one click", async () => {
    renderLine("member-without-grant");
    expect(await screen.findByText("Not granted")).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "Grant Cinema access" }),
    );
    // The demo grant records the acting staff member, as the server does.
    expect(
      await screen.findByText(/^Granted by Inês Martins on /),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Revoke Cinema access" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Not granted")).not.toBeInTheDocument();
  });

  it("moves focus to the swapped-in Grant button after a revoke, and back to Revoke after a grant", async () => {
    renderLine("sofia");
    fireEvent.click(
      await screen.findByRole("button", { name: "Revoke Cinema access" }),
    );
    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Revoke Cinema access",
      }),
    );
    const grantButton = await screen.findByRole("button", {
      name: "Grant Cinema access",
    });
    await waitFor(() => expect(grantButton).toHaveFocus());
    fireEvent.click(grantButton);
    const revokeButton = await screen.findByRole("button", {
      name: "Revoke Cinema access",
    });
    await waitFor(() => expect(revokeButton).toHaveFocus());
  });

  it("keeps a failed first load and its focused Retry mounted while the retry runs", async () => {
    const user = userEvent.setup();
    const refetch = vi.fn(() => Promise.resolve());
    accessOverride.current = {
      data: undefined,
      errorUpdateCount: 1,
      isError: true,
      isPending: false,
      isFetching: false,
      refetch,
    };
    const view = renderLine("sofia");
    await awaitCatalog("admin");
    expect(
      screen.getByText("We could not load Cinema access"),
    ).toBeInTheDocument();
    const retry = screen.getByRole("button");
    await user.click(retry);
    expect(refetch).toHaveBeenCalledTimes(1);
    // What react-query reports for a never-loaded query while its retry runs:
    // back to pending, the error count kept.
    accessOverride.current = {
      ...accessOverride.current,
      isError: false,
      isPending: true,
      isFetching: true,
    };
    view.rerender(lineFor("sofia"));
    expect(
      screen.getByText("We could not load Cinema access"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button")).toBe(retry);
    expect(retry).toHaveFocus();
    expect(retry).toHaveAttribute("aria-disabled", "true");
    await user.click(retry);
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
