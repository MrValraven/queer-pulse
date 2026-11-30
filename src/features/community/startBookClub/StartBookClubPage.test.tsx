import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { Route, Routes, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { MotionProvider } from "../../../app/providers/MotionProvider";
import { ApiError } from "../../../shared/api/client";
import type { AuthUser } from "../../auth/api/auth.api";
import type { CreateCommunityDto } from "../../communities/api/communities.api";
import { CommunityKindProvider } from "../../communities/CommunityKindProvider";
import {
  createdCommunityKind,
  resetCreatedCommunities,
} from "../../communities/startCommunity/createdCommunities.store";
import { currentUserSlug } from "../../members/data/demoCurrentUser";
import { emptyBookClubDraft } from "./startBookClub.model";
import {
  clearStoredBookClubDrafts,
  readBookClubDraft,
  writeBookClubDraft,
} from "./bookClubDraftStorage";
import { StartBookClubPage } from "./StartBookClubPage";

interface CreateCallbacks {
  onSuccess?: (dto: { slug: string; name: string } | null) => void;
  onError?: (error: Error) => void;
}

const mocks = vi.hoisted(() => ({
  createMutate:
    vi.fn<(dto: CreateCommunityDto, callbacks: CreateCallbacks) => void>(),
  /** When set, every `useDemoMode` reader sees this mode. */
  demoOverride: { demoMode: null as boolean | null },
  /** When set, every `useAuth` reader sees this member and checking state. */
  authOverride: {
    value: null as { user: AuthUser | null; checking: boolean } | null,
  },
}));

vi.mock(
  "../../communities/api/useCommunityMutations",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("../../communities/api/useCommunityMutations")
    >()),
    useCreateCommunity: () => ({
      mutate: mocks.createMutate,
      isPending: false,
    }),
  }),
);

vi.mock("../../../app/providers/authContext", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../../../app/providers/authContext")>();
  return {
    ...original,
    useAuth: () => {
      const value = original.useAuth();
      const override = mocks.authOverride.value;
      return override === null ? value : { ...value, ...override };
    },
  };
});

vi.mock("../../../app/providers/DemoModeProvider", async (importOriginal) => {
  const original =
    await importOriginal<
      typeof import("../../../app/providers/DemoModeProvider")
    >();
  return {
    ...original,
    useDemoMode: () => {
      const value = original.useDemoMode();
      const overrideMode = mocks.demoOverride.demoMode;
      return overrideMode === null
        ? value
        : { ...value, demoMode: overrideMode };
    },
  };
});

function LocationProbe() {
  const location = useLocation();
  return <p data-testid="location-probe">{location.pathname}</p>;
}

function renderStartBookClubPage() {
  return render(
    <TestProviders initialEntries={["/book-clubs/new"]}>
      <MotionProvider>
        <Routes>
          <Route
            path="/book-clubs/new"
            element={
              <CommunityKindProvider kind="book_club">
                <StartBookClubPage />
              </CommunityKindProvider>
            }
          />
          <Route path="/book-club/:slug" element={<LocationProbe />} />
        </Routes>
      </MotionProvider>
    </TestProviders>,
  );
}

function nameInput(): HTMLInputElement {
  return screen.getByLabelText(/^Book club name/);
}

function bookInput(): HTMLInputElement {
  return screen.getByLabelText(/^First book/);
}

function submitButton(): HTMLElement {
  return screen.getByRole("button", { name: "Start the book club" });
}

beforeEach(() => {
  mocks.createMutate.mockReset();
  mocks.demoOverride.demoMode = null;
  mocks.authOverride.value = null;
  resetCreatedCommunities();
  clearStoredBookClubDrafts();
});

describe("StartBookClubPage", () => {
  it("blocks a club with no book and names why", async () => {
    renderStartBookClubPage();
    await awaitCatalog("communities");
    fireEvent.change(nameInput(), { target: { value: "Sunday Readers" } });
    fireEvent.click(submitButton());

    expect(
      await screen.findByText("Add the book your club is reading"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Give your book club a name")).toBeNull();
    expect(screen.queryByTestId("location-probe")).toBeNull();
  });

  it("shows the city only for in-person or either", async () => {
    renderStartBookClubPage();
    await awaitCatalog("communities");
    expect(screen.getByLabelText("City")).toHaveValue("Lisbon");

    fireEvent.click(screen.getByRole("button", { name: "Online" }));
    await waitFor(() => expect(screen.queryByLabelText("City")).toBeNull());

    fireEvent.click(screen.getByRole("button", { name: "Either" }));
    expect(await screen.findByLabelText("City")).toBeInTheDocument();
  });

  it("creates a demo book club and lands on it", async () => {
    renderStartBookClubPage();
    await awaitCatalog("communities");
    fireEvent.change(nameInput(), { target: { value: "Sunday Readers" } });
    fireEvent.change(bookInput(), { target: { value: "Orlando" } });
    fireEvent.click(submitButton());

    expect(await screen.findByTestId("location-probe")).toHaveTextContent(
      "/book-club/sunday-readers",
    );
    expect(createdCommunityKind("sunday-readers")).toBe("book_club");
    expect(mocks.createMutate).not.toHaveBeenCalled();
    const toastLine =
      "Sunday Readers is open. Say hello to your first readers.";
    await waitFor(() =>
      expect(
        screen
          .getAllByRole("status")
          .some((region) => within(region).queryByText(toastLine) !== null),
      ).toBe(true),
    );
  });

  it("does not restore a draft after the club was created", async () => {
    // One catch-all route keeps the form mounted through the navigation, the
    // way a lazy route chunk does, so the pending save timer is still alive.
    render(
      <TestProviders initialEntries={["/book-clubs/new"]}>
        <MotionProvider>
          <Routes>
            <Route
              path="*"
              element={
                <CommunityKindProvider kind="book_club">
                  <StartBookClubPage />
                  <LocationProbe />
                </CommunityKindProvider>
              }
            />
          </Routes>
        </MotionProvider>
      </TestProviders>,
    );
    await awaitCatalog("communities");
    fireEvent.change(nameInput(), { target: { value: "Sunday Readers" } });
    fireEvent.change(bookInput(), { target: { value: "Orlando" } });
    fireEvent.click(submitButton());
    await waitFor(() =>
      expect(screen.getByTestId("location-probe")).toHaveTextContent(
        "/book-club/sunday-readers",
      ),
    );

    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(readBookClubDraft(currentUserSlug)).toBeNull();
  });

  it("names a taken web address on the field", async () => {
    mocks.demoOverride.demoMode = false;
    mocks.authOverride.value = { user: null, checking: false };
    mocks.createMutate.mockImplementation((_dto, callbacks) => {
      callbacks.onError?.(new ApiError(409, "Handle taken"));
    });
    renderStartBookClubPage();
    await awaitCatalog("communities");
    fireEvent.change(nameInput(), { target: { value: "Sunday Readers" } });
    fireEvent.change(bookInput(), { target: { value: "Orlando" } });
    fireEvent.click(submitButton());

    expect(
      await screen.findByText("That web address is taken. Try another one."),
    ).toBeInTheDocument();
    const sentDto = mocks.createMutate.mock.calls[0]?.[0];
    expect(sentDto?.kind).toBe("book_club");
    expect(sentDto?.nowReading).toBe("Orlando");
    expect(screen.getByLabelText(/^Web address/)).toBeInTheDocument();
    expect(screen.queryByTestId("location-probe")).toBeNull();
  });

  it("scrolls the extras into view when the member opens them", async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    renderStartBookClubPage();
    await awaitCatalog("communities");

    fireEvent.click(
      screen.getByRole("button", { name: /Add a cover or a web address/ }),
    );

    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(1));
  });

  it("restores the saved draft", async () => {
    writeBookClubDraft(currentUserSlug, {
      ...emptyBookClubDraft("Lisbon"),
      name: "Sunday Readers",
      book: "Orlando",
    });
    renderStartBookClubPage();
    await awaitCatalog("communities");

    expect(await screen.findByDisplayValue("Sunday Readers")).toBe(nameInput());
    expect(
      screen.getByText("We kept what you wrote last time."),
    ).toBeInTheDocument();
  });
});
