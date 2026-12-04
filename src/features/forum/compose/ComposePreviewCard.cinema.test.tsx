import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import {
  ComposePreviewCard,
  type ComposePreviewCardProps,
} from "./ComposePreviewCard";

vi.mock("../../studio/share/LazyStudioShareCard", () => ({
  LazyStudioShareCard: () => <div data-testid="studio-share-card" />,
}));
vi.mock("../../cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({ url }: { url: string }) => (
    <div data-testid="cinema-share-card" data-url={url} />
  ),
}));

const FILM_URL = "https://queerpulse.com/cinema/films/salt-water";
const TRACK_URL =
  "https://queerpulse.com/studio/track?id=3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10";

function renderPreview(body: string) {
  const props: ComposePreviewCardProps = {
    title: "Film night",
    body,
    category: null,
    tags: [],
    contentWarnings: [],
    photos: [],
    poll: null,
    isOfficial: false,
    isAnonymous: false,
    author: { name: "Philippine", initials: "PH" },
    community: null,
    isCrossPosted: false,
  };
  return render(
    <TestProviders>
      <ComposePreviewCard {...props} />
    </TestProviders>,
  );
}

describe("ComposePreviewCard with a Cinema film link", () => {
  it("shows the film card and takes the link out of the excerpt", () => {
    renderPreview(`watch this one\n\n${FILM_URL}`);
    expect(screen.getByTestId("cinema-share-card")).toHaveAttribute(
      "data-url",
      FILM_URL,
    );
    expect(screen.getByText("watch this one")).toBeInTheDocument();
    expect(screen.queryByText(/cinema\/films/)).toBeNull();
  });

  it("shows the film card over the unfurl placeholder of an external link", () => {
    renderPreview(`gigs https://example.org/gigs and ${FILM_URL}`);
    expect(screen.getByTestId("cinema-share-card")).toBeInTheDocument();
    expect(
      screen.queryByText("The link preview appears here once you publish."),
    ).toBeNull();
  });

  it("shows one card, the Studio one, when the draft has a Studio and a film link", () => {
    renderPreview(`watch ${FILM_URL} then hear ${TRACK_URL}`);
    expect(screen.getByTestId("studio-share-card")).toBeInTheDocument();
    expect(screen.queryByTestId("cinema-share-card")).toBeNull();
  });
});
