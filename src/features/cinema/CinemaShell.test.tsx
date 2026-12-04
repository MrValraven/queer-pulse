import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../app/routeMap";
import { API } from "../../test/msw/handlers";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { CinemaShell } from "./CinemaShell";
import { findMoneyText } from "./testing/moneyText";

describe("CinemaShell", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("demo keeps the sustain call to action", async () => {
    render(
      <TestProviders>
        <CinemaShell>x</CinemaShell>
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.getByRole("link", { name: /sustain/i })).toBeInTheDocument();
    // The showcase footer keeps the ledger link; the live case below asserts
    // the same href is gone, so both sides pin the real route.
    expect(screen.getByRole("link", { name: "Public ledger" })).toHaveAttribute(
      "href",
      routes.governance,
    );
  });

  it("live shows no money and links my submissions and credits", async () => {
    vi.resetModules();
    vi.stubEnv("VITE_API_URL", API);
    const { CinemaShell: LiveShell } = await import("./CinemaShell");
    const { TestProviders: TestProvidersLive } =
      await import("../../test/TestProviders");
    render(
      <TestProvidersLive>
        <LiveShell>x</LiveShell>
      </TestProvidersLive>,
    );
    await awaitCatalog("cinema");
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
    expect(
      document.querySelector('a[href="/cinema/submit/mine"]'),
    ).not.toBeNull();
    expect(document.querySelector('a[href="/cinema/credits"]')).not.toBeNull();
    expect(document.querySelector(`a[href="${routes.governance}"]`)).toBeNull();
    expect(
      screen.queryByRole("link", { name: "Public ledger" }),
    ).not.toBeInTheDocument();
  });
});
