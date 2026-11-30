import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TestProviders } from "../../../../test/TestProviders";
import { AUTH_STORAGE_KEY } from "../../cookies.data";
import { CommunitiesLandingPage } from "./CommunitiesLandingPage";

afterEach(() => {
  localStorage.clear();
});

describe("CommunitiesLandingPage in Portuguese", () => {
  it("a guest reads the page in pt", async () => {
    localStorage.setItem("qp.lang", "pt");
    localStorage.setItem(AUTH_STORAGE_KEY, "false");
    render(
      <TestProviders initialEntries={["/for/communities"]}>
        <CommunitiesLandingPage />
      </TestProviders>,
    );
    expect(
      (await screen.findAllByRole("link", { name: "Junta-te à QueerPulse" }))
        .length,
    ).toBeGreaterThan(0);
    expect(screen.queryByText("Join QueerPulse")).toBeNull();
  });
});
