import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../../test/TestProviders";
import { DEMO_CINEMA_ADMIN_COLLECTIONS } from "../demo/cinemaAdminCuration.data";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { CinemaAdminCollections } from "./CinemaAdminCollections";

// Copy keys stand in for text, and each value is appended so a row's own
// buttons can be told apart ("...moveUp|Letters Home").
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
  addCta: "admin:cinema.collections.addCta",
  editCta: "admin:cinema.collections.editCta",
  titleLabel: "admin:cinema.collections.titleLabel",
  saveCta: "admin:cinema.collections.saveCta",
  publishCta: "admin:cinema.collections.publishCta",
  deleteCta: "admin:cinema.collections.deleteCta",
  whyCurator: "admin:cinema.collections.whyCurator",
  whyCuratorNone: "admin:cinema.collections.whyCuratorNone",
  moveUp: (name: string) => `admin:cinema.collections.moveUp|${name}`,
};

const [SLOW_TIDES_FIXTURE, LETTERS_HOME_FIXTURE] =
  DEMO_CINEMA_ADMIN_COLLECTIONS;
if (!SLOW_TIDES_FIXTURE || !LETTERS_HOME_FIXTURE) {
  throw new Error("the demo collections fixture needs two collections");
}
const SLOW_TIDES = SLOW_TIDES_FIXTURE;
const LETTERS_HOME = LETTERS_HOME_FIXTURE;

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
});

function renderTab() {
  return render(
    <TestProviders initialEntries={["/admin/cinema"]}>
      <CinemaAdminCollections />
    </TestProviders>,
  );
}

async function openSheetOf(title: string) {
  const titleText = await screen.findByText(title);
  const row = titleText.closest("li");
  if (!row) throw new Error(`no row for ${title}`);
  fireEvent.click(within(row).getByRole("button", { name: KEY.editCta }));
  return screen.findByRole("dialog", { name: title });
}

describe("CinemaAdminCollections (demo)", () => {
  it("reorders collections with Move up", async () => {
    renderTab();
    await screen.findByText(LETTERS_HOME.title);
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent(
      SLOW_TIDES.title,
    );
    fireEvent.click(
      screen.getByRole("button", { name: KEY.moveUp(LETTERS_HOME.title) }),
    );
    await waitFor(() =>
      expect(screen.getAllByRole("listitem")[0]).toHaveTextContent(
        LETTERS_HOME.title,
      ),
    );
  });

  it("names the refusal when publishing an empty collection", async () => {
    renderTab();
    fireEvent.click(await screen.findByRole("button", { name: KEY.addCta }));
    const dialog = await screen.findByRole("dialog", {
      name: "admin:cinema.collections.dialogTitle",
    });
    fireEvent.change(
      within(dialog).getByRole("textbox", { name: KEY.titleLabel }),
      {
        target: { value: "Empty shelf" },
      },
    );
    fireEvent.click(within(dialog).getByRole("button", { name: KEY.saveCta }));
    const sheet = await screen.findByRole("dialog", { name: "Empty shelf" });
    fireEvent.click(
      within(sheet).getByRole("button", { name: KEY.publishCta }),
    );
    expect(
      await within(sheet).findByText(/cinema:errors\.collectionPublishEmpty/),
    ).toBeInTheDocument();
  });

  it("offers only the collection's curators for a why note", async () => {
    renderTab();
    const sheet = await openSheetOf(SLOW_TIDES.title);
    const selects = within(sheet).getAllByLabelText(KEY.whyCurator);
    expect(selects).toHaveLength(SLOW_TIDES.entries.length);
    const expectedNames = SLOW_TIDES.curators.map(
      (curator) => curator.persona.name,
    );
    for (const select of selects) {
      const optionTexts = within(select)
        .getAllByRole("option")
        .map((option) => option.textContent);
      expect(optionTexts).toEqual([KEY.whyCuratorNone, ...expectedNames]);
    }
  });

  it("hides Delete on a published collection", async () => {
    renderTab();
    const sheet = await openSheetOf(SLOW_TIDES.title);
    expect(
      within(sheet).getByRole("button", {
        name: "admin:cinema.collections.unpublishCta",
      }),
    ).toBeInTheDocument();
    expect(
      within(sheet).queryByRole("button", { name: KEY.deleteCta }),
    ).not.toBeInTheDocument();
  });

  it("offers Delete on a draft collection", async () => {
    renderTab();
    const sheet = await openSheetOf(LETTERS_HOME.title);
    expect(
      within(sheet).getByRole("button", { name: KEY.deleteCta }),
    ).toBeInTheDocument();
  });
});
