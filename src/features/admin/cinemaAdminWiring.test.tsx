import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { routes } from "../../app/routeMap";
import { visibleAdminNavSections } from "../../shared/components/layout/adminNav.data";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { CINEMA_AUDIT_ACTIONS } from "../cinema/api/cinema.types";
import { adminCinemaFilmPath } from "../cinema/cinemaPaths";
import { AdminCinemaTitleReportActions } from "./AdminCinemaTitleReportActions";
import type { ModReport } from "./adminModeration.data";
import { modActionsFor } from "./adminModeration.data";
import { resetCinemaAdminDemoStateForTests } from "./cinema/demo/cinemaAdminDemoStore";
import { AUDIT_ACTION_LABEL_KEY } from "./moderationActionLabels";

const FILM_ID = "demo-title-the-lighthouse-choir";

const report = {
  id: "report-cinema-1",
  subjectType: "cinema_title",
  subjectId: FILM_ID,
  title: "The Lighthouse Choir",
  reportedName: "The Lighthouse Choir",
} as ModReport;

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
});

/** Every `/admin/cinema` link the rail offers one viewer. */
function cinemaItemsFor(options: {
  isFullConsole: boolean;
  isAdmin: boolean;
  staffRoles: Parameters<typeof visibleAdminNavSections>[0]["staffRoles"];
}) {
  return visibleAdminNavSections(options)
    .flatMap((section) => section.items.map((item) => ({ section, item })))
    .filter(({ item }) => item.to === routes.adminCinema);
}

describe("Cinema admin wiring", () => {
  it("labels every Cinema audit action", () => {
    expect(CINEMA_AUDIT_ACTIONS).toHaveLength(39);
    for (const action of CINEMA_AUDIT_ACTIONS) {
      expect(AUDIT_ACTION_LABEL_KEY[action]).toMatch(
        /^admin:moderation\.action\.cinema/,
      );
    }
  });

  it("shows Cinema in the editorial rail for the editorial grant and for moderators", () => {
    const editorialOnly = cinemaItemsFor({
      isFullConsole: false,
      isAdmin: false,
      staffRoles: ["editorial"],
    });
    expect(editorialOnly).toHaveLength(1);
    const [editorialEntry] = editorialOnly;
    expect(editorialEntry?.section.id).toBe("editorial");
    expect(editorialEntry?.item.labelKey).toBe("shared:adminNav.items.cinema");

    expect(
      cinemaItemsFor({ isFullConsole: true, isAdmin: false, staffRoles: [] }),
    ).toHaveLength(1);
    expect(
      cinemaItemsFor({ isFullConsole: true, isAdmin: true, staffRoles: [] }),
    ).toHaveLength(1);
    expect(
      cinemaItemsFor({
        isFullConsole: false,
        isAdmin: false,
        staffRoles: ["resource_curator"],
      }),
    ).toHaveLength(0);
  });

  it("links a cinema_title report to the film editor", async () => {
    render(
      <TestProviders>
        <AdminCinemaTitleReportActions report={report} />
      </TestProviders>,
    );
    await awaitCatalog("admin");
    expect(
      screen.getByRole("link", { name: "Open film in the Cinema console" }),
    ).toHaveAttribute("href", `/admin/cinema/films/${FILM_ID}`);
    expect(adminCinemaFilmPath(FILM_ID)).toBe(`/admin/cinema/films/${FILM_ID}`);
  });

  it("keeps the generic hide and remove tiles off a cinema_title report", () => {
    const actionIds = modActionsFor("cinema_title").map((action) => action.id);
    expect(actionIds).not.toContain("hide");
    expect(actionIds).not.toContain("remove");
  });

  it("takes the film down with the report id and report_upheld, then offers no second takedown", async () => {
    render(
      <TestProviders>
        <AdminCinemaTitleReportActions report={report} />
      </TestProviders>,
    );
    await awaitCatalog("admin");
    expect(
      screen.getByText(
        "Upholding this report takes the film down for every member.",
      ),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Take down film" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Take down film" }),
    );
    expect(await screen.findByText(/^Film taken down/)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Take down film" }),
    ).not.toBeInTheDocument();
  });
});
