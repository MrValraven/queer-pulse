import { Suspense } from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { routes } from "../../app/routeMap";
import { communityRoutes } from "./routes";

vi.mock("./ReadingGroupsPage", () => ({
  ReadingGroupsPage: () => <div data-testid="book-club-directory" />,
}));

function LocationProbe() {
  const location = useLocation();
  return (
    <div data-testid="location">
      {location.pathname}
      {location.search}
      {location.hash}
    </div>
  );
}

describe("community pathway routes", () => {
  it("redirects /reading-groups to /book-clubs", async () => {
    render(
      <MemoryRouter initialEntries={[routes.readingGroups]}>
        <Suspense fallback={null}>
          <Routes>{communityRoutes()}</Routes>
        </Suspense>
        <LocationProbe />
      </MemoryRouter>,
    );
    expect(await screen.findByTestId("book-club-directory")).toBeTruthy();
    expect(screen.getByTestId("location").textContent).toBe("/book-clubs");
  });

  it("keeps the query on the /reading-groups redirect", async () => {
    render(
      <MemoryRouter
        initialEntries={[`${routes.readingGroups}?format=online#clubs`]}
      >
        <Suspense fallback={null}>
          <Routes>{communityRoutes()}</Routes>
        </Suspense>
        <LocationProbe />
      </MemoryRouter>,
    );
    expect(await screen.findByTestId("book-club-directory")).toBeTruthy();
    expect(screen.getByTestId("location").textContent).toBe(
      "/book-clubs?format=online#clubs",
    );
  });
});
