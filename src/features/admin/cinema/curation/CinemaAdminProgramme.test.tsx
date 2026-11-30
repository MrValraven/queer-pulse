import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../../test/TestProviders";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { CinemaAdminProgramme } from "./CinemaAdminProgramme";

// Copy keys stand in for text, with each value appended.
vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
    t: (key: string, values?: Record<string, unknown>) =>
      values ? `${key}|${Object.values(values).join("|")}` : key,
  }),
}));

const KEY = {
  planCta: "admin:cinema.programme.planCta",
  current: "admin:cinema.programme.current",
  weekStartsOn: "admin:cinema.programme.weekStartsOn",
  notMonday: "admin:cinema.programme.notMonday",
  saveCta: "admin:cinema.programme.saveCta",
  cover: "admin:cinema.programme.cover",
  edit: "admin:common.edit",
  deleteCta: "admin:cinema.programme.deleteCta",
};

// Sunday 23:30 in Lisbon: the hub's week began on Monday 2026-11-23.
const SUNDAY_NIGHT_IN_LISBON = "2026-11-29T23:30:00Z";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(SUNDAY_NIGHT_IN_LISBON));
  resetCinemaAdminDemoStateForTests();
});

afterEach(() => {
  vi.useRealTimers();
});

function renderTab() {
  return render(
    <TestProviders initialEntries={["/admin/cinema"]}>
      <CinemaAdminProgramme />
    </TestProviders>,
  );
}

describe("CinemaAdminProgramme (demo)", () => {
  it("marks the current week as on the hub", async () => {
    renderTab();
    const currentChip = await screen.findByText(KEY.current);
    expect(currentChip.closest("li")).toHaveTextContent("Nov 23, 2026");
    expect(screen.getAllByText(KEY.current)).toHaveLength(1);
  });

  it("opens Plan a week on next Monday in Lisbon", async () => {
    renderTab();
    fireEvent.click(await screen.findByRole("button", { name: KEY.planCta }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByLabelText(KEY.weekStartsOn)).toHaveValue(
      "2026-11-30",
    );
  });

  it("refuses a Tuesday before saving", async () => {
    renderTab();
    fireEvent.click(await screen.findByRole("button", { name: KEY.planCta }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.change(within(dialog).getByLabelText(KEY.weekStartsOn), {
      target: { value: "2026-12-01" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: KEY.saveCta }));
    expect(await within(dialog).findByText(KEY.notMonday)).toBeInTheDocument();
  });

  it("labels the first pick as the cover film", async () => {
    renderTab();
    const weekRow = (await screen.findByText(KEY.current)).closest("li");
    if (!weekRow) throw new Error("no row for the current week");
    fireEvent.click(within(weekRow).getByRole("button", { name: KEY.edit }));
    const dialog = await screen.findByRole("dialog");
    await waitFor(() =>
      expect(within(dialog).getAllByText(KEY.cover)).toHaveLength(1),
    );
    const firstPick = within(dialog).getAllByText(KEY.cover)[0]?.closest("li");
    expect(firstPick).toHaveTextContent("A Quiet Kind of Thunder");
  });

  it("opens a week that already has picks instead of a blank one", async () => {
    renderTab();
    fireEvent.click(await screen.findByRole("button", { name: KEY.planCta }));
    const dialog = await screen.findByRole("dialog");
    // Next Monday, 2026-11-30, is already planned in the seed.
    expect(
      await within(dialog).findByRole("button", { name: KEY.deleteCta }),
    ).toBeInTheDocument();
    expect(within(dialog).getAllByText(KEY.cover)).toHaveLength(1);
    expect(within(dialog).getByText("Night Bus to Faro")).toBeInTheDocument();
  });
});
