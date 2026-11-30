import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { CinemaAboutPage } from "./CinemaAboutPage";
import { CinemaMembershipPage } from "./CinemaMembershipPage";
import { CinemaRightsPage } from "./CinemaRightsPage";

function headingText(): string {
  return screen
    .getAllByRole("heading")
    .map((heading) => heading.textContent ?? "")
    .join(" | ");
}

describe("Cinema info pages in demo", () => {
  it("demo About, Membership and Rights keep their content", async () => {
    const about = render(
      <TestProviders>
        <CinemaAboutPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(headingText()).toContain("The split, explained");
    about.unmount();

    const membership = render(
      <TestProviders>
        <CinemaMembershipPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(document.body.textContent).toContain("The door");
    membership.unmount();

    render(
      <TestProviders>
        <CinemaRightsPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(document.body.textContent).toContain(
      "What you agree to, and what we agree to.",
    );
  });

  it("the FAQ answer folds through Collapse", async () => {
    render(
      <TestProviders>
        <CinemaRightsPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    const question = screen.getByRole("button", {
      name: /Is the contract really non-exclusive\?/,
    });
    expect(question.getAttribute("aria-expanded")).toBe("false");
    expect(
      screen.queryByText(/We hold no exclusivity over any territory/),
    ).toBe(null);
    fireEvent.click(question);
    expect(question.getAttribute("aria-expanded")).toBe("true");
    expect(
      await screen.findByText(/We hold no exclusivity over any territory/),
    ).toBeTruthy();
  });
});
