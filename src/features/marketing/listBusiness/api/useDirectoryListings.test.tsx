import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  DirectoryListingsContext,
  type DirectoryListingsActions,
} from "../../../../app/providers/useDirectoryListingsActions";
import { blankDraft } from "../listingFormDraft";
import type { PendingListing } from "../listBusiness.data";
import type {
  MyListingsResult,
  OwnerListingsSource,
} from "./ownerListingsSource";
import { createDemoOwnerListingsSource } from "./ownerListingsSource.demo";
import { composeLiveSubmitted } from "./ownerListingsSource.http";
import { useDirectoryListings } from "./useDirectoryListings";
import { OwnerListingsSourceProvider } from "./useOwnerListingsSource";

// The seam reads the demo flag only when no adapter is injected, and the hook
// reads the session, so both answer fixed values here.
vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));

vi.mock("../../../../app/providers/authContext", () => ({
  useAuth: () => ({ user: null, loggedIn: true }),
}));

function listing(ref: string, name: string): PendingListing {
  return {
    ...blankDraft(),
    path: "claim",
    ref,
    status: "review",
    slug: ref.toLowerCase(),
    submittedBy: "member-1",
    name,
  };
}

function actionsWith(
  local: PendingListing[],
  withdrawn: string[] = [],
): DirectoryListingsActions {
  return {
    local,
    withdrawn: new Set(withdrawn),
    addListing: vi.fn<DirectoryListingsActions["addListing"]>(),
    withdrawListing: vi.fn<DirectoryListingsActions["withdrawListing"]>(),
    deleteListing: vi.fn<DirectoryListingsActions["deleteListing"]>(),
  };
}

function renderListings(
  source: OwnerListingsSource,
  actions: DirectoryListingsActions,
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <DirectoryListingsContext.Provider value={actions}>
        <OwnerListingsSourceProvider source={source}>
          {children}
        </OwnerListingsSourceProvider>
      </DirectoryListingsContext.Provider>
    </QueryClientProvider>
  );
  return renderHook(() => useDirectoryListings(), { wrapper });
}

describe("useDirectoryListings through the demo adapter", () => {
  it("shows the local pending list and never reads a server", async () => {
    const readAll = vi.fn<OwnerListingsSource["readAll"]>(() =>
      Promise.resolve({ items: [], total: 0 }),
    );
    const source: OwnerListingsSource = {
      ...createDemoOwnerListingsSource(),
      readAll,
    };
    const local = [listing("QPL-1", "Local one"), listing("QPL-2", "Two")];
    const { result } = renderListings(source, actionsWith(local));

    expect(result.current.submitted.map((item) => item.ref)).toEqual([
      "QPL-1",
      "QPL-2",
    ]);
    await Promise.resolve();
    expect(readAll).not.toHaveBeenCalled();
  });
});

describe("useDirectoryListings through the live adapter", () => {
  it("layers the overlay over the server rows and drops withdrawn refs", async () => {
    const saved = listing("QPL-1", "Saved");
    const gone = listing("QPL-2", "Withdrawn");
    const optimistic = listing("QPL-NEW", "Optimistic");
    const readAll = vi.fn<OwnerListingsSource["readAll"]>(
      (): Promise<MyListingsResult> =>
        Promise.resolve({ items: [saved, gone], total: 2 }),
    );
    const source: OwnerListingsSource = {
      scope: "live",
      capabilities: { isServerKept: true },
      readAll,
      composeSubmitted: composeLiveSubmitted,
    };
    const { result } = renderListings(
      source,
      actionsWith([optimistic], ["QPL-2"]),
    );

    await waitFor(() =>
      expect(result.current.submitted.map((item) => item.ref)).toEqual([
        "QPL-NEW",
        "QPL-1",
      ]),
    );
    expect(readAll).toHaveBeenCalledTimes(1);
  });
});
