import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { JoinRequestDTO } from "../auth/api/joinRequest.api";
import { JOIN_REQUESTS } from "./api/joinRequests.data";
import { dtoToView } from "./api/useJoinRequests";
import { JoinRequestCard } from "./JoinRequestCard";

/**
 * Contract: a request that came through the Cinema page (`source ===
 * "cinema_landing"`) carries a "Cinema" chip on the review card; every other
 * source shows no chip. The row goes through the real `dtoToView`, so the flag
 * comes from the wire `source`.
 */

const BASE_REQUEST: JoinRequestDTO = JOIN_REQUESTS.find(
  (request) => request.status === "pending",
)!;

function CardForSource({ source }: { source: string | null }) {
  const { t, language } = useTranslation();
  const item = dtoToView({ ...BASE_REQUEST, source }, t, language);
  return (
    <JoinRequestCard
      item={item}
      leaving={false}
      stage="pending"
      selected={false}
      onApprove={vi.fn()}
      onDecline={vi.fn()}
      onToggleSelect={vi.fn()}
      currentUserId={null}
      onClaim={vi.fn()}
      onRelease={vi.fn()}
    />
  );
}

function renderCard(source: string | null) {
  return render(<CardForSource source={source} />, {
    wrapper: TestProviders,
  });
}

describe("dtoToView isCinemaLanding", () => {
  it("reads the Cinema page source", () => {
    const t = (key: string) => key;

    expect(
      dtoToView({ ...BASE_REQUEST, source: "cinema_landing" }, t, "en")
        .isCinemaLanding,
    ).toBe(true);
    expect(
      dtoToView({ ...BASE_REQUEST, source: "studio_artist" }, t, "en")
        .isCinemaLanding,
    ).toBe(false);
    expect(
      dtoToView({ ...BASE_REQUEST, source: null }, t, "en").isCinemaLanding,
    ).toBe(false);
  });
});

describe("JoinRequestCard Cinema chip", () => {
  it("shows the Cinema chip on the card", async () => {
    renderCard("cinema_landing");

    expect(await screen.findByText("Cinema")).toBeInTheDocument();
  });

  it("shows no Cinema chip for another source", async () => {
    renderCard("homepage_hero");

    expect(await screen.findByText("Came from")).toBeInTheDocument();
    expect(screen.queryByText("Cinema")).not.toBeInTheDocument();
  });
});
