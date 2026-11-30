import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { cinema as englishCinemaCatalog } from "../../../../shared/i18n/catalogs/en/cinema";
import { awaitCatalog } from "../../../../test/awaitCatalog";
import { TestProviders } from "../../../../test/TestProviders";
import { CINEMA_HUB_TIMEZONE } from "../../../cinema/api/cinema.types";
import {
  getCinemaAdminDemoState,
  resetCinemaAdminDemoStateForTests,
} from "../demo/cinemaAdminDemoStore";
import { CinemaAdminOpenCalls } from "./CinemaAdminOpenCalls";

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
});

async function renderTab() {
  render(
    <TestProviders initialEntries={["/admin/cinema?tab=open-calls"]}>
      <CinemaAdminOpenCalls />
    </TestProviders>,
  );
  await awaitCatalog("admin", "cinema", "common");
}

async function rowOf(name: string): Promise<HTMLElement> {
  const title = await screen.findByText(name);
  const row = title.closest("li");
  if (!row) throw new Error(`no row for ${name}`);
  return row;
}

async function openAddDialog(): Promise<HTMLElement> {
  fireEvent.click(await screen.findByRole("button", { name: "Add open call" }));
  return screen.findByRole("dialog", { name: "Add an open call" });
}

/** The English line for a Cinema error key, or the key itself while the
 *  catalog has no line for it. */
function causeCopyOf(catalogKey: string): string {
  const catalog: Record<string, string | undefined> = englishCinemaCatalog;
  return catalog[catalogKey] ?? `cinema:${catalogKey}`;
}

describe("Cinema console: open calls (demo)", () => {
  it("names a past deadline when publishing", async () => {
    await renderTab();
    const draftRow = await rowOf("Harbour Studio Residency");
    fireEvent.click(
      within(draftRow).getByRole("button", { name: "Edit open call" }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "Edit open call",
    });
    fireEvent.change(within(dialog).getByLabelText("Deadline"), {
      target: { value: "2020-01-01T10:00" },
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Save open call" }),
    );
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    const row = await rowOf("Harbour Studio Residency");
    fireEvent.click(
      within(row).getByRole("button", { name: "Publish open call" }),
    );
    const alert = await within(row).findByRole("alert");
    expect(alert).toHaveTextContent("The open call was not published");
    expect(alert).toHaveTextContent(causeCopyOf("errors.openCallDeadlinePast"));
  });

  it("adds and removes detail rows up to 20", async () => {
    await renderTab();
    const dialog = await openAddDialog();
    const addButton = within(dialog).getByRole("button", {
      name: "Add detail",
    });
    for (let count = 0; count < 25; count += 1) fireEvent.click(addButton);
    expect(within(dialog).getAllByLabelText(/^Label of detail/)).toHaveLength(
      20,
    );
    expect(addButton).toHaveAttribute("aria-disabled", "true");
    expect(
      within(dialog).getByText("An open call lists 20 details at most."),
    ).toBeInTheDocument();
    fireEvent.click(
      within(dialog).getAllByRole("button", { name: /^Remove detail/ })[0]!,
    );
    expect(within(dialog).getAllByLabelText(/^Label of detail/)).toHaveLength(
      19,
    );
    expect(addButton).not.toHaveAttribute("aria-disabled");
  });

  it("shows the deadline in Lisbon time", async () => {
    await renderTab();
    const dialog = await openAddDialog();
    fireEvent.change(within(dialog).getByLabelText("Deadline"), {
      target: { value: "2027-01-31T23:59" },
    });
    const expectedLisbonText = new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: CINEMA_HUB_TIMEZONE,
    }).format(new Date("2027-01-31T23:59"));
    expect(
      await within(dialog).findByText(`In Lisbon: ${expectedLisbonText}`),
    ).toBeInTheDocument();
  });

  it("blocks a details row with only one of label and value", async () => {
    await renderTab();
    const openCallCount = getCinemaAdminDemoState().openCalls.length;
    const dialog = await openAddDialog();
    fireEvent.change(within(dialog).getByLabelText("Title"), {
      target: { value: "Winter shorts" },
    });
    fireEvent.change(within(dialog).getByLabelText("Brief"), {
      target: { value: "Send us something warm." },
    });
    fireEvent.change(within(dialog).getByLabelText("Deadline"), {
      target: { value: "2027-02-01T12:00" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: "Add detail" }));
    const labelInput = within(dialog).getByLabelText("Label of detail 1");
    fireEvent.change(labelInput, { target: { value: "Runtime" } });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Save open call" }),
    );
    expect(
      await within(dialog).findByText(
        "Fill both the label and the value, or remove the row",
      ),
    ).toBeInTheDocument();
    expect(within(dialog).getByLabelText("Value of detail 1")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(getCinemaAdminDemoState().openCalls).toHaveLength(openCallCount);
    fireEvent.change(within(dialog).getByLabelText("Value of detail 1"), {
      target: { value: "Up to 15 minutes" },
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Save open call" }),
    );
    await waitFor(() =>
      expect(getCinemaAdminDemoState().openCalls).toHaveLength(
        openCallCount + 1,
      ),
    );
  });

  it("says the old address stays when it is cleared on edit", async () => {
    await renderTab();
    const row = await rowOf("Harbour Studio Residency");
    fireEvent.click(
      within(row).getByRole("button", { name: "Edit open call" }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "Edit open call",
    });
    fireEvent.change(within(dialog).getByLabelText("Address"), {
      target: { value: "" },
    });
    expect(
      await within(dialog).findByText(/harbour-studio-residency/),
    ).toBeInTheDocument();
  });
});
