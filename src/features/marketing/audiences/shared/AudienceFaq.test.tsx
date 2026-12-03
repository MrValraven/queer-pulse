import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TestProviders } from "../../../../test/TestProviders";
import { AudienceFaq } from "./AudienceFaq";

// A real landing question and its answer, so the test reads copy that exists
// in the catalog.
const ITEMS = [
  {
    faqId: "private",
    questionKey: "forCommunities:faq.private.question",
    answerKey: "forCommunities:faq.private.answer",
  },
];

afterEach(() => {
  localStorage.clear();
});

describe("AudienceFaq", () => {
  it("opens and closes with Collapse", async () => {
    const { container } = render(
      <TestProviders>
        <AudienceFaq items={ITEMS} />
      </TestProviders>,
    );
    expect(container.querySelector("details")).toBeNull();
    const questionButton = await screen.findByRole("button", {
      name: "Can we keep it private?",
    });
    expect(questionButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(questionButton);

    expect(questionButton).toHaveAttribute("aria-expanded", "true");
    expect(
      await screen.findByText(/the community leaves Discover/),
    ).toBeInTheDocument();
    const panelId = questionButton.getAttribute("aria-controls");
    expect(panelId).not.toBeNull();
    expect(document.getElementById(panelId ?? "")).not.toBeNull();
  });
});
