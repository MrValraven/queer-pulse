import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { TestProviders } from "../../../test/TestProviders";
import {
  demoDismissAdminCinemaAccessRequest,
  demoGetAdminCinemaAccessRequests,
} from "./demo/cinemaAdminDemoQueues";
import { resetCinemaAdminDemoStateForTests } from "./demo/cinemaAdminDemoStore";
import { CinemaAdminWaiting } from "./CinemaAdminWaiting";

// Copy keys read as themselves until the catalog task lands.
vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

function renderWaiting() {
  render(
    <TestProviders initialEntries={["/admin/cinema?tab=waiting"]}>
      <CinemaAdminWaiting />
    </TestProviders>,
  );
}

function grantButtonsIn(list: HTMLElement) {
  return within(list).getAllByRole("button", {
    name: "admin:cinema.waiting.grantLabel",
  });
}

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
});

describe("Waiting for Cinema tab (demo)", () => {
  it("grants a waiting member and drops the row", async () => {
    renderWaiting();
    const list = await screen.findByRole("list");
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(30),
    );
    const firstGrant = grantButtonsIn(list)[0];
    if (!firstGrant) throw new Error("no waiting row");
    fireEvent.click(firstGrant);
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(29),
    );
    expect(
      await screen.findByText("admin:cinema.waiting.granted"),
    ).toBeInTheDocument();
  });

  it("names the cause and drops the row when a request was already handled", async () => {
    renderWaiting();
    const list = await screen.findByRole("list");
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(30),
    );
    // Another console handles the first request after this list loaded.
    const handledRequest = demoGetAdminCinemaAccessRequests(null).items[0];
    if (!handledRequest) throw new Error("no waiting request");
    demoDismissAdminCinemaAccessRequest(handledRequest.id);
    const firstGrant = grantButtonsIn(list)[0];
    if (!firstGrant) throw new Error("no waiting row");
    fireEvent.click(firstGrant);
    expect(
      await screen.findByText(
        "admin:cinema.waiting.grantFailed. cinema:errors.accessRequestNotFound",
      ),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(29),
    );
  });

  it("confirms, then dismisses a request and drops the row", async () => {
    renderWaiting();
    const list = await screen.findByRole("list");
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(30),
    );
    const firstDismiss = within(list).getAllByRole("button", {
      name: "admin:cinema.waiting.dismissLabel",
    })[0];
    if (!firstDismiss) throw new Error("no waiting row");
    fireEvent.click(firstDismiss);
    // Dismiss request asks first; Cancel leaves the row.
    const dialog = await screen.findByRole("dialog");
    fireEvent.click(
      within(dialog).getByRole("button", {
        name: "admin:cinema.waiting.dismissCta",
      }),
    );
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(29),
    );
  });

  it("loads the next members on Show more", async () => {
    renderWaiting();
    const list = await screen.findByRole("list");
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(30),
    );
    fireEvent.click(
      await screen.findByRole("button", {
        name: "admin:cinema.waiting.showMore",
      }),
    );
    await waitFor(() =>
      expect(within(list).getAllByRole("listitem")).toHaveLength(34),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "admin:cinema.waiting.showMore" }),
      ).not.toBeInTheDocument(),
    );
  });
});
