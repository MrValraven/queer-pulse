import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import { communityKeysFor } from "../api/communityQueryKeys";
import type {
  CommunitySource,
  CommunitySourceEnv,
} from "../api/communitySource";
import { createDemoCommunitySource } from "../api/communitySource.demo";
import { createHttpCommunitySource } from "../api/communitySource.http";
import { useHandleTaken } from "./useHandleTaken";

/**
 * The handle probe reads the communities seam: it asks `readHandleTaken` only
 * with `hasHandleTakenProbe`, under the scoped handle key. Live still probes
 * and the prototype still never does.
 */

const mocks = vi.hoisted(() => ({
  source: { current: undefined } as { current: unknown },
}));

vi.mock("../api/useCommunitySource", () => ({
  useCommunitySource: () => mocks.source.current,
}));
vi.mock("../../../shared/hooks", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../shared/hooks")>()),
  // The probe waits for typing to stop; the spec answers at once.
  useDebouncedValue: <Value,>(value: Value) => value,
}));

const translateKey: TFunction = (key: string) => key;

function buildEnv(queryClient: QueryClient): CommunitySourceEnv {
  return {
    queryClient,
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  };
}

function renderProbe(
  handle: string,
  createSource: (env: CommunitySourceEnv) => CommunitySource,
  readHandleTaken: CommunitySource["readHandleTaken"],
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const source = createSource(buildEnv(queryClient));
  mocks.source.current = { ...source, readHandleTaken };
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  const view = renderHook(() => useHandleTaken(handle), { wrapper });
  return { ...view, queryClient };
}

describe("useHandleTaken", () => {
  it("live asks the seam and caches the answer under the scoped key", async () => {
    const readHandleTaken = vi.fn<CommunitySource["readHandleTaken"]>(() =>
      Promise.resolve(true),
    );
    const { result, queryClient } = renderProbe(
      "sunday-swim",
      createHttpCommunitySource,
      readHandleTaken,
    );

    await waitFor(() => expect(result.current).toBe(true));
    expect(readHandleTaken).toHaveBeenCalledWith("sunday-swim");
    expect(
      queryClient.getQueryData(
        communityKeysFor("live").handleTaken("sunday-swim"),
      ),
    ).toBe(true);
  });

  it("live never probes a one-letter handle", () => {
    const readHandleTaken = vi.fn<CommunitySource["readHandleTaken"]>(() =>
      Promise.resolve(true),
    );
    const { result } = renderProbe(
      "s",
      createHttpCommunitySource,
      readHandleTaken,
    );

    expect(result.current).toBe(false);
    expect(readHandleTaken).not.toHaveBeenCalled();
  });

  it("the prototype never probes and reads the handle as free", () => {
    const readHandleTaken = vi.fn<CommunitySource["readHandleTaken"]>(() =>
      Promise.resolve(true),
    );
    const { result } = renderProbe(
      "sunday-swim",
      createDemoCommunitySource,
      readHandleTaken,
    );

    expect(result.current).toBe(false);
    expect(readHandleTaken).not.toHaveBeenCalled();
  });
});
