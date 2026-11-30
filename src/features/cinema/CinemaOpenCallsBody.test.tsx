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
    await awaitCatalog("cinema");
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
    expect(screen.queryByRole("link", { name: /apply/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });

  it("an open call links Apply to its own target", async () => {
    await awaitCatalog("cinema");
    render(
      <TestProviders>
        <CommissionCard
          call={{ ...baseCall, applyTo: "/cinema/submit?call=x" }}
        />
      </TestProviders>,
    );
    expect(screen.getByRole("link", { name: /apply/i })).toHaveAttribute(
      "href",
      "/cinema/submit?call=x",
    );
  });
});
