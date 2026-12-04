import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import { gatheringDetails } from "../../gatherings/data";
import { gatheringPath } from "../../gatherings/gatheringPaths";
import { ShareToChatPreview } from "./ShareToChatPreview";

vi.mock("../api/useLinkPreview", () => ({
  useLinkPreview: () => ({ data: undefined, isLoading: false }),
  hasPreviewContent: () => false,
}));
vi.mock("../../studio/share/LazyStudioShareCard", () => ({
  LazyStudioShareCard: ({
    target,
  }: {
    target: { kind: string; id: string };
  }) => <div data-testid="studio-card">{`${target.kind}:${target.id}`}</div>,
}));
vi.mock("../../cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({
    target,
    url,
    surface,
  }: {
    target: { kind: string; slug: string };
    url: string;
    surface: string;
  }) => (
    <div data-testid="cinema-card" data-url={url} data-surface={surface}>
      {`${target.kind}:${target.slug}`}
    </div>
  ),
}));

const PLAYLIST_URL =
  "https://queerpulse.com/studio/collection?id=3f2b8c1e-4d5a-4b6c-8e9f-0a1b2c3d4e5f";

describe("ShareToChatPreview with a Studio link", () => {
  it("shows the live card with the note under it and hides the URL", () => {
    render(
      <TestProviders>
        <ShareToChatPreview
          recipients={[]}
          body={`para a viagem\n${PLAYLIST_URL}`}
        />
      </TestProviders>,
    );
    expect(screen.getByTestId("studio-card")).toHaveTextContent(
      "playlist:3f2b8c1e-4d5a-4b6c-8e9f-0a1b2c3d4e5f",
    );
    expect(screen.getByText("para a viagem")).toBeInTheDocument();
    expect(screen.queryByText(/queerpulse\.com/)).toBeNull();
  });
});

describe("ShareToChatPreview with a Cinema film link", () => {
  const FILM_PATH = "/cinema/films/salt-water";

  it("shows the film card the sent bubble shows, with the note under it", () => {
    const filmUrl = `${window.location.origin}${FILM_PATH}`;
    render(
      <TestProviders>
        <ShareToChatPreview recipients={[]} body={`watch this\n${filmUrl}`} />
      </TestProviders>,
    );
    const card = screen.getByTestId("cinema-card");
    expect(card).toHaveTextContent("film:salt-water");
    expect(card).toHaveAttribute("data-url", filmUrl);
    expect(card).toHaveAttribute("data-surface", "chat");
    expect(screen.getByText("watch this")).toBeInTheDocument();
    expect(screen.queryByText(/cinema\/films/)).toBeNull();
  });

  it("shows the film card for a relative film link too", () => {
    render(
      <TestProviders>
        <ShareToChatPreview recipients={[]} body={FILM_PATH} />
      </TestProviders>,
    );
    expect(screen.getByTestId("cinema-card")).toHaveTextContent(
      "film:salt-water",
    );
  });

  it("shows only the Studio card when the note carries both links", () => {
    const filmUrl = `${window.location.origin}${FILM_PATH}`;
    render(
      <TestProviders>
        <ShareToChatPreview
          recipients={[]}
          body={`watch ${filmUrl} then ${PLAYLIST_URL}`}
        />
      </TestProviders>,
    );
    expect(screen.getByTestId("studio-card")).toBeInTheDocument();
    expect(screen.queryByTestId("cinema-card")).toBeNull();
  });
});

describe("ShareToChatPreview with an event link", () => {
  it("shows the same event card as the sent bubble, with the note under it", async () => {
    const fixture = gatheringDetails["supper-club-12"];
    if (!fixture) throw new Error("Missing demo gathering fixture");
    const eventPath = gatheringPath(fixture.slug);
    const eventUrl = `${window.location.origin}${eventPath}`;
    const { container } = render(
      <TestProviders>
        <ShareToChatPreview recipients={[]} body={`come along\n${eventUrl}`} />
      </TestProviders>,
    );

    expect(await screen.findByText(fixture.hood)).toBeInTheDocument();
    expect(screen.getByText(/come along/)).toBeInTheDocument();
    expect(container.querySelector(`a[href="${eventUrl}"]`)).toBeNull();
    expect(container.querySelectorAll(`a[href="${eventPath}"]`).length).toBe(2);
  });
});
