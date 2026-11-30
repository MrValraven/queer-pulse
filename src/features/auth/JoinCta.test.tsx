import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { AUTH_STORAGE_KEY } from "../marketing/cookies.data";
import { JOIN_REQUEST_SOURCES } from "./api/joinRequestSource";
import { JoinCta, type JoinCtaProps } from "./JoinCta";
import { JOIN_CTA_LABEL_KEYS } from "./joinCtaLabels.data";

function renderCta(props: JoinCtaProps) {
  localStorage.setItem(AUTH_STORAGE_KEY, "false");
  return render(
    <TestProviders>
      <JoinCta {...props} />
    </TestProviders>,
  );
}

afterEach(() => {
  localStorage.clear();
});

describe("JoinCta", () => {
  it("links to the request page tagged with its source", async () => {
    renderCta({ source: "housing_explainer" });
    const link = await screen.findByRole("link", {
      name: "Ask to join and see the housing board",
    });
    expect(link).toHaveAttribute(
      "href",
      "/auth/request-invite?from=housing_explainer",
    );
  });

  it("links to the bare request page without a source", async () => {
    renderCta({});
    const link = await screen.findByRole("link", { name: "Ask to join" });
    expect(link).toHaveAttribute("href", "/auth/request-invite");
  });

  it("labelKey overrides the source label and interpolates values", async () => {
    renderCta({
      source: "public_profile",
      labelKey: "common:joinCta.label.messageMember",
      labelValues: { name: "Alex" },
    });
    expect(
      await screen.findByRole("link", { name: "Ask to join and message Alex" }),
    ).toBeInTheDocument();
  });

  it("shows the next-step line only when asked", async () => {
    const nextStepText =
      "A few questions, read by our team, answer in a few days";
    const { unmount } = renderCta({ hasNextStepLine: true });
    expect(await screen.findByText(nextStepText)).toBeInTheDocument();
    unmount();
    renderCta({});
    await screen.findByRole("link", { name: "Ask to join" });
    expect(screen.queryByText(nextStepText)).toBeNull();
  });

  it("every source has a label key", () => {
    for (const source of JOIN_REQUEST_SOURCES) {
      expect(JOIN_CTA_LABEL_KEYS[source]).toMatch(/^common:joinCta\.label/);
    }
  });
});
