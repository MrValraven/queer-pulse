import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../../../test/awaitCatalog";
import { TestProviders } from "../../../../test/TestProviders";
import {
  getCinemaAdminDemoState,
  resetCinemaAdminDemoStateForTests,
} from "../demo/cinemaAdminDemoStore";
import { CinemaAdminSubmissions } from "./CinemaAdminSubmissions";

const mocks = vi.hoisted(() => ({ isDraftCoverNull: false }));

// With the flag set, the draft film the dialog reads has no cover, the state
// a failed server-side poster copy leaves.
vi.mock("../hooks/useCinemaAdminTitles", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../hooks/useCinemaAdminTitles")>();
  return {
    ...original,
    useCinemaAdminTitle: (titleId: string) => {
      const result = original.useCinemaAdminTitle(titleId);
      return mocks.isDraftCoverNull && result.data
        ? { ...result, data: { ...result.data, coverImageUrl: null } }
        : result;
    },
  };
});

beforeEach(() => {
  resetCinemaAdminDemoStateForTests();
  mocks.isDraftCoverNull = false;
});

async function renderTab() {
  render(
    <TestProviders initialEntries={["/admin/cinema?tab=submissions"]}>
      <CinemaAdminSubmissions />
    </TestProviders>,
  );
  await awaitCatalog("admin", "cinema", "common");
}

async function openSheetOf(title: string): Promise<HTMLElement> {
  const row = (await screen.findByText(title)).closest("li");
  if (!row) throw new Error(`no row for ${title}`);
  fireEvent.click(within(row).getByRole("button", { name: "Open submission" }));
  return screen.findByRole("dialog", { name: title });
}

function demoSubmissionTitled(title: string) {
  const submission = getCinemaAdminDemoState().submissions.find(
    (row) => row.title === title,
  );
  if (!submission) throw new Error(`no demo submission titled ${title}`);
  return submission;
}

describe("Cinema console: submissions (demo)", () => {
  it("lists received submissions by default, oldest first", async () => {
    await renderTab();
    expect(await screen.findByText("Cinderblock Summer")).toBeInTheDocument();
    const titles = screen
      .getAllByRole("listitem")
      .map((item) => item.textContent ?? "");
    expect(titles[0]).toMatch(/Cinderblock Summer/);
    expect(titles[1]).toMatch(/Tidewater Sundays/);
    expect(titles[2]).toMatch(/Soft Machines/);
    expect(screen.queryByText("Letters to a Quiet Harbour")).toBeNull();
    expect(screen.getByRole("button", { name: "Received" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("accepts with a draft film and links to it", async () => {
    await renderTab();
    const sheet = await openSheetOf("Cinderblock Summer");
    fireEvent.click(
      await within(sheet).findByRole("button", { name: "Accept submission" }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "Accept Cinderblock Summer?",
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Accept submission" }),
    );
    const link = await within(dialog).findByRole("link", {
      name: "Open draft film",
    });
    const createdTitle =
      demoSubmissionTitled("Cinderblock Summer").createdTitle;
    expect(createdTitle).not.toBeNull();
    expect(link).toHaveAttribute(
      "href",
      `/admin/cinema/films/${createdTitle?.id}`,
    );
  });

  it("defaults a 22 minute submission to a short", async () => {
    demoSubmissionTitled("Cinderblock Summer").runtimeMinutes = 22;
    await renderTab();
    const sheet = await openSheetOf("Cinderblock Summer");
    fireEvent.click(
      await within(sheet).findByRole("button", { name: "Accept submission" }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "Accept Cinderblock Summer?",
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Accept submission" }),
    );
    await within(dialog).findByRole("link", { name: "Open draft film" });
    const draft = getCinemaAdminDemoState().titles.find(
      (title) =>
        title.sourceSubmissionId ===
        demoSubmissionTitled("Cinderblock Summer").id,
    );
    expect(draft?.kind).toBe("short");
  });

  it("needs a note to decline and says the filmmaker reads it", async () => {
    await renderTab();
    const sheet = await openSheetOf("Soft Machines");
    fireEvent.click(
      await within(sheet).findByRole("button", { name: "Decline submission" }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "Decline Soft Machines?",
    });
    expect(
      within(dialog).getByText(/The filmmaker reads this note/),
    ).toBeInTheDocument();
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Decline submission" }),
    );
    expect(
      await within(dialog).findByText("Write a note for the filmmaker."),
    ).toBeInTheDocument();
    expect(demoSubmissionTitled("Soft Machines").status).toBe("received");
    fireEvent.change(within(dialog).getByLabelText("Note to the filmmaker"), {
      target: { value: "The screener link did not open." },
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Decline submission" }),
    );
    await waitFor(() =>
      expect(demoSubmissionTitled("Soft Machines").status).toBe("declined"),
    );
  });

  it("opens the screener in a new tab without the opener", async () => {
    await renderTab();
    const sheet = await openSheetOf("Cinderblock Summer");
    const link = await within(sheet).findByRole("link", {
      name: /Open screener/,
    });
    expect(link).toHaveAttribute("href", expect.stringMatching(/^https:\/\//));
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows no actions on a withdrawn submission", async () => {
    await renderTab();
    fireEvent.click(await screen.findByRole("button", { name: "Withdrawn" }));
    const sheet = await openSheetOf("The Glass Orchard");
    await within(sheet).findByRole("link", { name: /Open screener/ });
    expect(
      within(sheet).queryByRole("button", { name: "Accept submission" }),
    ).toBeNull();
    expect(
      within(sheet).queryByRole("button", { name: "Decline submission" }),
    ).toBeNull();
    expect(
      within(sheet).queryByRole("button", { name: "Mark in review" }),
    ).toBeNull();
  });

  it("names a poster that did not reach the draft and offers a cover upload", async () => {
    mocks.isDraftCoverNull = true;
    demoSubmissionTitled("Cinderblock Summer").posterUrl =
      "https://example.org/poster.jpg";
    await renderTab();
    const sheet = await openSheetOf("Cinderblock Summer");
    fireEvent.click(
      await within(sheet).findByRole("button", { name: "Accept submission" }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "Accept Cinderblock Summer?",
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Accept submission" }),
    );
    const link = await within(dialog).findByRole("link", {
      name: "Upload a cover in the film editor",
    });
    const createdTitle =
      demoSubmissionTitled("Cinderblock Summer").createdTitle;
    expect(link).toHaveAttribute(
      "href",
      `/admin/cinema/films/${createdTitle?.id}`,
    );
    // The notice folds open with a fade, so it reads as visible once the
    // fade has run.
    // Collapse mounts its panel only while open and marks a closing panel
    // inert. jsdom never runs the fade, so the panel's opacity stays at its
    // starting 0 here: the open, non-inert panel is the shown state.
    const notice = await within(dialog).findByText(/could not be copied/);
    expect(notice).toBeInTheDocument();
    expect(notice.closest("[inert]")).toBeNull();
  });
});

describe("Cinema console: accepting a submission without a ready film (demo)", () => {
  it("blocks Accept while the file is processing and says why", async () => {
    await renderTab();
    const sheet = await openSheetOf("Soft Machines");
    const accept = await within(sheet).findByRole("button", {
      name: "Accept submission",
    });
    expect(accept).toHaveAttribute("aria-disabled", "true");
    const reasonId = accept.getAttribute("aria-describedby");
    expect(reasonId).not.toBeNull();
    expect(document.getElementById(reasonId ?? "")).toHaveTextContent(
      "Accept opens once there is a ready film file",
    );
    fireEvent.click(accept);
    expect(
      screen.queryByRole("dialog", { name: /Accept Soft Machines/ }),
    ).toBeNull();
  });

  it("blocks Accept with the no film reason when nothing was delivered", async () => {
    const submission = demoSubmissionTitled("Soft Machines");
    submission.video = { ...submission.video, status: "none" };
    await renderTab();
    const sheet = await openSheetOf("Soft Machines");
    const accept = await within(sheet).findByRole("button", {
      name: "Accept submission",
    });
    expect(accept).toHaveAttribute("aria-disabled", "true");
    expect(
      document.getElementById(accept.getAttribute("aria-describedby") ?? ""),
    ).toHaveTextContent("ready film file or a screener link");
  });

  it("leaves Accept open for a screener link", async () => {
    await renderTab();
    const sheet = await openSheetOf("Cinderblock Summer");
    const accept = await within(sheet).findByRole("button", {
      name: "Accept submission",
    });
    expect(accept).not.toHaveAttribute("aria-disabled");
    expect(accept).not.toHaveAttribute("aria-describedby");
  });
});

describe("Cinema console: submission sheet details (demo)", () => {
  it("shows Member without a profile link when the submitter is gone", async () => {
    const submission = demoSubmissionTitled("Soft Machines");
    submission.submitter = {
      ...submission.submitter,
      displayName: "",
      slug: "",
    };
    await renderTab();
    const sheet = await openSheetOf("Soft Machines");
    const member = await within(sheet).findByText("Member");
    expect(member.closest("a")).toBeNull();
    expect(
      within(sheet).queryByRole("link", { name: "Member" }),
    ).not.toBeInTheDocument();
  });

  it("shows a screener that is not https as text, not a link", async () => {
    demoSubmissionTitled("Cinderblock Summer").screenerUrl =
      "http://example.org/screener/plain";
    await renderTab();
    const sheet = await openSheetOf("Cinderblock Summer");
    expect(
      await within(sheet).findByText("http://example.org/screener/plain"),
    ).toBeInTheDocument();
    expect(
      within(sheet).queryByRole("link", { name: /Open screener/ }),
    ).not.toBeInTheDocument();
  });
});
