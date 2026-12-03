import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommissionCard } from "./CinemaOpenCallsBody";
import type { Commission } from "./openCalls.data";

const baseCall: Commission = {
  id: "call-1",
  type: "Commission",
  status: "open",
  statusLabel: "Open",
  titlePre: "A ",
  titleEm: "call",
  body: <p>Body</p>,
  details: [{ k: "Format", v: "Short" }],
  deadline: "30 June 2026",
  remaining: "21 days remaining",
};

describe("CommissionCard", () => {
  it("a closed call without an amount shows neither amount nor Apply", async () => {
    render(
      <TestProviders>
        <CommissionCard
          call={{
            ...baseCall,
            amount: undefined,
            applyTo: null,
            closedLabel: "Closed",
            isBriefDownloadShown: false,
          }}
        />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.queryByRole("link", { name: /apply/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });

  it("an open call links Apply to its own target", async () => {
    render(
      <TestProviders>
        <CommissionCard
          call={{ ...baseCall, applyTo: "/cinema/submit?call=x" }}
        />
      </TestProviders>,
    );
    // The provider queues the catalog load on mount, so the wait follows
    // the render (see awaitCatalog).
    await awaitCatalog("cinema");
    expect(screen.getByRole("link", { name: /apply/i })).toHaveAttribute(
      "href",
      "/cinema/submit?call=x",
    );
  });
});
