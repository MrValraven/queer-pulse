import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { CinemaSubmitPage } from "./CinemaSubmitPage";
import { CinemaSubmitStepper } from "./CinemaSubmitStepper";
import { SUBMIT_STEPS } from "./cinemaSubmit.data";

describe("CinemaSubmitStepper", () => {
  it("renders one tab per step it is given", () => {
    render(
      <TestProviders>
        <CinemaSubmitStepper
          steps={SUBMIT_STEPS.slice(0, 4)}
          step={0}
          reached={0}
          onGo={() => {}}
        />
      </TestProviders>,
    );
    expect(screen.getAllByRole("tab")).toHaveLength(4);
  });

  it("the demo wizard still shows five steps and the promise panel", async () => {
    render(
      <TestProviders initialEntries={["/cinema/submit"]}>
        <CinemaSubmitPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.getAllByRole("tab")).toHaveLength(5);
    expect(await screen.findByText("The promise, in numbers")).toBeTruthy();
  });
});
