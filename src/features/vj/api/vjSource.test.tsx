import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import type { VjPackDTO } from "../../../shared/contracts/vj";
import { useVjPacks } from "./useVjPacks";
import { VjSourceProvider } from "./useVjSource";
import type { VjSource } from "./vjSource";
import { createDemoVjSource } from "./vjSource.demo";
import { createHttpVjSource } from "./vjSource.http";
import { vjKeys, vjKeysFor } from "./vjKeys";

const SCOPES: readonly SourceScope[] = ["demo", "live"];
const PACK_ID = "00000000-0000-4000-8000-0000000000a1";
const EVENT_PACK_ID = "00000000-0000-4000-8000-0000000000b2";

const STUB_PACK: VjPackDTO = {
  id: PACK_ID,
  name: "Philippine's opener",
  position: 0,
  clipCount: 0,
  totalByteSize: 0,
  coverThumbnailUrl: null,
  createdBy: null,
  createdAt: "2026-12-01T20:00:00.000Z",
  updatedAt: "2026-12-01T20:00:00.000Z",
  event: null,
};

describe("vjKeysFor", () => {
  it.each(SCOPES)(
    "builds the same arrays vjKeys builds from the flag (%s)",
    (scope) => {
      const isDemoMode = isDemoScope(scope);
      const keys = vjKeysFor(scope);
      expect(keys.root).toEqual(vjKeys.root);
      expect(keys.packs()).toEqual(vjKeys.packs(isDemoMode));
      expect(keys.packClipsRoot).toEqual(vjKeys.packClipsRoot);
      expect(keys.packClips(PACK_ID)).toEqual(
        vjKeys.packClips(PACK_ID, isDemoMode),
      );
      expect(keys.clips()).toEqual(vjKeys.clips(isDemoMode));
      expect(keys.scenes()).toEqual(vjKeys.scenes(isDemoMode));
      expect(keys.setlists()).toEqual(vjKeys.setlists(isDemoMode));
      expect(keys.packEventRoot).toEqual(vjKeys.packEventRoot);
      expect(keys.packEvent(EVENT_PACK_ID)).toEqual(
        vjKeys.packEvent(EVENT_PACK_ID, isDemoMode),
      );
      expect(keys.upcomingEvents()).toEqual(vjKeys.upcomingEvents(isDemoMode));
      expect(keys.live()).toEqual(vjKeys.live(isDemoMode));
    },
  );
});

describe("VJ source adapters", () => {
  it("the HTTP adapter answers for live and keeps the library on a server", () => {
    const source = createHttpVjSource();
    expect(source.scope).toBe("live");
    expect(source.capabilities.isServerKept).toBe(true);
  });

  it("the demo adapter answers for demo and keeps the library in the demo store", () => {
    const source = createDemoVjSource();
    expect(source.scope).toBe("demo");
    expect(source.capabilities.isServerKept).toBe(false);
  });
});

describe("VjSourceProvider", () => {
  it.each(SCOPES)(
    "hands useVjPacks the injected stub and its scope's keys (%s)",
    async (scope) => {
      const readPacks = vi.fn<VjSource["readPacks"]>(() =>
        Promise.resolve({ items: [STUB_PACK] }),
      );
      const stub: VjSource = {
        ...createDemoVjSource(),
        scope,
        capabilities: { isServerKept: scope === "live" },
        readPacks,
      };
      const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });
      function Wrapper({ children }: { children: ReactNode }) {
        return (
          <QueryClientProvider client={queryClient}>
            <VjSourceProvider source={stub}>{children}</VjSourceProvider>
          </QueryClientProvider>
        );
      }

      const { result } = renderHook(() => useVjPacks(), { wrapper: Wrapper });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });
      expect(result.current.data).toEqual([STUB_PACK]);
      expect(readPacks).toHaveBeenCalledTimes(1);
      expect(queryClient.getQueryData(vjKeysFor(scope).packs())).toEqual([
        STUB_PACK,
      ]);
      expect(
        queryClient.getQueryData(vjKeys.packs(!isDemoScope(scope))),
      ).toBeUndefined();
    },
  );
});
