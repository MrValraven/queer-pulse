import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import type { FilmCardView } from "../api/cinema.adapters";
import { findMoneyText } from "../testing/moneyText";
import { LiveFilmCard } from "./LiveFilmCard";

const VIEW: FilmCardView = {
  id: "title-1",
  slug: "the-light",
  filmHref: "/cinema/films/the-light",
  watchHref: "/cinema/films/the-light/watch",
  title: "The light",
  eyebrow: "Documentary · 2025",
  metaLine: "Maria Vasconcelos · Portugal · 1h 32m",
  tint: "coral",
  captionTags: ["CC English"],
  durationLabel: "1h 32m",
  progressPercent: 40,
  isFinished: false,
  saveInput: {
    id: "title-1",
    slug: "the-light",
    title: "The light",
    directorsLine: "Maria Vasconcelos",
    durationLabel: "1h 32m",
    synopsis: null,
  },
};

describe("LiveFilmCard", () => {
  it("links to the film page, shows progress and no money", async () => {
    render(
      <TestProviders>
        <LiveFilmCard view={VIEW} />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(
      document.querySelector('a[href="/cinema/films/the-light"]'),
    ).not.toBeNull();
    expect(screen.getByText("40% watched")).toBeInTheDocument();
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });

  it("toggles the watchlist without following the link", async () => {
    render(
      <TestProviders>
        <LiveFilmCard view={VIEW} />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    const saveButton = screen.getByRole("button", {
      name: "Add to watchlist",
    });
    expect(saveButton).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(saveButton);
    expect(
      screen.getByRole("button", { name: "Remove from watchlist" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("shows Watched for a finished film", async () => {
    render(
      <TestProviders>
        <LiveFilmCard
          view={{ ...VIEW, isFinished: true, progressPercent: 100 }}
        />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(screen.getByText("Watched")).toBeInTheDocument();
  });
});
