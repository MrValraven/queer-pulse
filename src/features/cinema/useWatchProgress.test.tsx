import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DemoModeProvider } from "../../app/providers/DemoModeProvider";

const sent: number[] = [];

vi.mock("./api/useCinemaPlayback", () => ({
  useReportProgress: () => ({
    mutate: (positionSeconds: number) => {
      sent.push(positionSeconds);
    },
  }),
}));

import { useProgressReporter } from "./useWatchProgress";

function renderReporter() {
  const client = new QueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <DemoModeProvider>{children}</DemoModeProvider>
    </QueryClientProvider>
  );
  return renderHook(() => useProgressReporter("title-1"), { wrapper });
}

beforeEach(() => {
  sent.length = 0;
});

describe("useProgressReporter", () => {
  it("sends once per 15 seconds of advance", () => {
    const { result } = renderReporter();
    act(() => {
      result.current.reportPosition(1);
      result.current.reportPosition(14.9);
    });
    expect(sent).toEqual([]);
    act(() => result.current.reportPosition(15.2));
    expect(sent).toEqual([15]);
  });

  it("never reports the resume seek", () => {
    const { result } = renderReporter();
    act(() => {
      result.current.seedPosition(120);
      result.current.reportPosition(125);
    });
    expect(sent).toEqual([]);
  });

  it("flushes the latest position on unmount and never sends 0", () => {
    const { result, unmount } = renderReporter();
    act(() => result.current.reportPosition(9));
    expect(sent).toEqual([]);
    unmount();
    expect(sent.at(-1)).toBe(9);
    expect(sent).not.toContain(0);
  });

  it("flushes a paused position and skips a repeat of the same second", () => {
    const { result } = renderReporter();
    act(() => result.current.flush(33.4));
    act(() => result.current.flush(33.9));
    expect(sent).toEqual([33]);
  });
});
