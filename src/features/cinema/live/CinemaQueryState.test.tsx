import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { TestProviders } from "../../../test/TestProviders";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { CinemaQueryState, type CinemaNotFoundCopy } from "./CinemaQueryState";

const NOT_FOUND_COPY: CinemaNotFoundCopy = {
  titleKey: "cinema:live.notFound.title",
  bodyKey: "cinema:live.notFound.description",
  ctaKey: "cinema:live.notFound.cta",
  to: "/cinema/browse",
};

function queryOf(overrides: Record<string, unknown>) {
  return {
    data: undefined,
    error: null,
    isPending: false,
    isError: false,
    isRefetching: false,
    refetch: vi.fn(),
    ...overrides,
  } as never;
}

async function renderState(
  query: ReturnType<typeof queryOf>,
  client = new QueryClient(),
  notFound?: CinemaNotFoundCopy,
) {
  render(
    <TestProviders queryClient={client}>
      <CinemaQueryState
        query={query}
        skeleton={<p>loading skeleton</p>}
        errorTitleKey="cinema:live.error.retry"
        notFound={notFound}
      >
        {(data: string) => <p>{data}</p>}
      </CinemaQueryState>
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("CinemaQueryState", () => {
  it("shows the skeleton while pending", async () => {
    await renderState(queryOf({ isPending: true }));
    expect(screen.getByText("loading skeleton")).toBeInTheDocument();
  });

  it("renders the data", async () => {
    await renderState(queryOf({ data: "the film" }));
    expect(screen.getByText("the film")).toBeInTheDocument();
  });

  it("invalidates the gate on cinema_access_required", async () => {
    const client = new QueryClient();
    const spy = vi.spyOn(client, "invalidateQueries");
    const error = new ApiError(403, "cinema_access_required", {
      code: "cinema_access_required",
    });
    await renderState(queryOf({ isError: true, error }), client);
    await waitFor(() =>
      expect(spy).toHaveBeenCalledWith({ queryKey: ["cinema", "me"] }),
    );
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("shows the not-found copy on 404", async () => {
    const error = new ApiError(404, "cinema_title_not_found", {
      code: "cinema_title_not_found",
    });
    await renderState(
      queryOf({ isError: true, error }),
      new QueryClient(),
      NOT_FOUND_COPY,
    );
    expect(screen.getByText("This film isn't available")).toBeInTheDocument();
    expect(
      screen.getByText("This film is not available to watch right now."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/cinema/browse");
  });

  it("names the cause of any other failure and retries", async () => {
    const refetch = vi.fn();
    const error = new ApiError(500, "cinema_mux_unavailable", {
      code: "cinema_mux_unavailable",
    });
    await renderState(queryOf({ isError: true, error, refetch }));
    screen.getByRole("button").click();
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("keeps data under a notice when a background refetch hit a server failure", async () => {
    const error = new ApiError(500, "cinema_mux_unavailable", {
      code: "cinema_mux_unavailable",
    });
    await renderState(queryOf({ isError: true, error, data: "kept" }));
    expect(screen.getByText("kept")).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("replaces stale data with the not-found state when a refetch answers 404", async () => {
    const error = new ApiError(404, "cinema_title_not_found", {
      code: "cinema_title_not_found",
    });
    await renderState(
      queryOf({ isError: true, error, data: "stale page" }),
      new QueryClient(),
      NOT_FOUND_COPY,
    );
    expect(screen.queryByText("stale page")).toBeNull();
    expect(screen.getByText("This film isn't available")).toBeInTheDocument();
  });
});
