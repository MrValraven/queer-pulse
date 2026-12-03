import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useEffect, useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import type { QuizshowTemplateCardField } from "../../../shared/contracts/quizshow";
import { resetQuizshowDemoStore } from "../api/quizshowDemoStore";
import { demoGetTemplate } from "../api/quizshowDemoTemplates";
import { QUIZSHOW_DEMO_TEMPLATE_IDS } from "../demo/quizshowTemplates.data";
import { STUDIO_NATIVE_UNDO_ATTRIBUTE } from "../shared/quizshowNativeUndo";
import { QuizshowTemplateDetails } from "./QuizshowTemplateDetails";
import {
  missingCardFieldsOf,
  quizResponseOfTemplate,
  type QuizshowTemplateQuizResponse,
} from "./quizshowTemplateResponse";
import {
  useQuizshowTemplateDraft,
  type QuizshowTemplateDraft,
} from "./useQuizshowTemplateDraft";
import type { QuizshowTemplatePublishing } from "./useQuizshowTemplatePublish";

const SAVE_FIRST_KEY = "quizshow:templates.details.saveFirst";
const FIX_FIRST_KEY = "quizshow:templates.details.fixFirst";
const CARD_INCOMPLETE_KEY = "quizshow:errors.template_card_incomplete";

/**
 * The real draft hook over an adapted template, with a stub publish: it blocks
 * on unsaved edits (or on `hasQuizProblems`), and a Publish click shows the
 * card fields still blank.
 */
function DetailsHarness({
  response,
  hasQuizProblems = false,
  isPending = false,
  onDraft,
}: {
  response: QuizshowTemplateQuizResponse;
  hasQuizProblems?: boolean;
  isPending?: boolean;
  /** Hears the draft after every render, so a test can read what a save would send. */
  onDraft?: (templateDraft: QuizshowTemplateDraft) => void;
}) {
  const templateDraft = useQuizshowTemplateDraft({ data: response });
  useEffect(() => {
    onDraft?.(templateDraft);
  });
  const [shownMissingFields, setShownMissingFields] = useState<
    readonly QuizshowTemplateCardField[]
  >([]);
  const { languages } = response.quiz;
  const localMissing = missingCardFieldsOf(templateDraft.card, languages);
  let blockedReasonKey: string | null = null;
  if (templateDraft.isUnsaved) blockedReasonKey = SAVE_FIRST_KEY;
  else if (hasQuizProblems) blockedReasonKey = FIX_FIRST_KEY;
  else if (localMissing.length > 0) blockedReasonKey = CARD_INCOMPLETE_KEY;
  const publishing: QuizshowTemplatePublishing = {
    isPending,
    blockedReasonKey,
    shownMissingFields,
    rejectedProblems: [],
    errorKey: null,
    publish: () => setShownMissingFields(localMissing),
    unpublish: () => undefined,
  };
  return (
    <QuizshowTemplateDetails
      templateDraft={templateDraft}
      meta={response.template}
      languages={languages}
      publishing={publishing}
    />
  );
}

async function renderDetails(
  templateId: string,
  options: {
    hasQuizProblems?: boolean;
    isPending?: boolean;
    onDraft?: (templateDraft: QuizshowTemplateDraft) => void;
  } = {},
) {
  const response = quizResponseOfTemplate(demoGetTemplate(templateId));
  const { unmount } = render(
    <TestProviders>
      <DetailsHarness
        response={response}
        hasQuizProblems={options.hasQuizProblems}
        isPending={options.isPending}
        onDraft={options.onDraft}
      />
    </TestProviders>,
  );
  await awaitCatalog("quizshow");
  return { response, unmount };
}

/** The panel's own status line; the toast regions carry the role too. */
function panelStatusLine(): HTMLElement {
  const panel = screen.getByRole("region", { name: "Template card" });
  return within(panel).getByRole("status");
}

function publishButton(): HTMLElement {
  return screen.getByRole("button", { name: "Publish template" });
}

/** The field a missing line names: its control lists the line in `aria-describedby`. */
function fieldDescribedBy(line: HTMLElement): HTMLElement | null {
  if (line.id === "") return null;
  return document.querySelector<HTMLElement>(
    `[aria-describedby~="${line.id}"]`,
  );
}

function describedTextOf(element: HTMLElement): string {
  const describedById = element.getAttribute("aria-describedby");
  if (describedById === null) return "";
  return document.getElementById(describedById)?.textContent ?? "";
}

describe("QuizshowTemplateDetails", () => {
  beforeEach(() => {
    resetQuizshowDemoStore();
  });

  it("shows the card title and description in both languages and the staff notes", async () => {
    const { response } = await renderDetails(
      QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory,
    );
    const { card, staffNotes } = response.template;

    expect(
      screen.getByRole("region", { name: "Template card" }),
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue(card.title.en)).toBeInTheDocument();
    expect(screen.getByDisplayValue(card.title.pt)).toBeInTheDocument();
    expect(screen.getByDisplayValue(card.description.en)).toBeInTheDocument();
    expect(screen.getByDisplayValue(card.description.pt)).toBeInTheDocument();
    const notesField = screen.getByRole("textbox", { name: /Staff notes/ });
    expect((notesField as HTMLTextAreaElement).value).toBe(staffNotes);
    expect(staffNotes).toContain("Round 1, question 1:");
  });

  it("marks the card panel so Cmd/Ctrl+Z keeps the browser's own undo there", async () => {
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory);

    expect(
      screen
        .getByRole("region", { name: "Template card" })
        .hasAttribute(STUDIO_NATIVE_UNDO_ATTRIBUTE),
    ).toBe(true);
  });

  it("shows Draft or who published it and when", async () => {
    const draftView = await renderDetails(
      QUIZSHOW_DEMO_TEMPLATE_IDS.queerCinema,
    );
    expect(panelStatusLine()).toHaveTextContent("Draft. Only our team sees it");
    draftView.unmount();

    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory);
    const statusLine = panelStatusLine();
    expect(statusLine).toHaveTextContent(/^Published .*2026 by Rui Marçal$/);
    expect(statusLine).not.toHaveTextContent("Draft");
  });

  it("keeps Publish template blocked while there are unsaved changes and says to save first", async () => {
    const user = userEvent.setup();
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.queerCinema);
    const englishTitle = screen.getByDisplayValue("Queer cinema classics");

    await user.type(englishTitle, " revisited");

    const button = publishButton();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).not.toHaveAttribute("disabled");
    expect(describedTextOf(button)).toBe(
      "Save your changes first, then publish",
    );
  });

  it("says to fix the problems first", async () => {
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.queerCinema, {
      hasQuizProblems: true,
    });
    const button = publishButton();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(describedTextOf(button)).toBe(
      "Fix the problems listed below, then publish",
    );
  });

  it("names the missing card fields after a blocked Publish", async () => {
    const user = userEvent.setup();
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.queerCinema);
    expect(
      screen.queryByText("Add a description in this language"),
    ).not.toBeInTheDocument();

    const button = publishButton();
    expect(button).toHaveAttribute("aria-disabled", "true");
    await user.click(button);

    const missingLine = await screen.findByText(
      "Add a description in this language",
    );
    const descriptionGroup = screen.getByRole("group", {
      name: "Card description",
    });
    expect(descriptionGroup).toContainElement(missingLine);
    const portugueseDescription = fieldDescribedBy(missingLine);
    expect(portugueseDescription).toHaveAttribute("aria-invalid", "true");
    expect(portugueseDescription).toHaveValue("");
    expect(
      screen.queryByText("Add a title in this language"),
    ).not.toBeInTheDocument();
  });

  it("moves focus to the blank Portuguese description after a blocked Publish", async () => {
    const user = userEvent.setup();
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.queerCinema);

    await user.click(publishButton());

    const missingLine = await screen.findByText(
      "Add a description in this language",
    );
    const portugueseDescription = fieldDescribedBy(missingLine);
    expect(portugueseDescription).toHaveValue("");
    expect(portugueseDescription).toHaveFocus();
  });

  it("marks the publish button busy with no blocked state while a write runs", async () => {
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory, {
      isPending: true,
    });
    const button = screen.getByRole("button", { name: "Unpublish template" });
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).not.toHaveAttribute("aria-disabled", "true");
    expect(button).not.toHaveAttribute("aria-describedby");
  });

  it("offers Unpublish template on a published template", async () => {
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory);
    expect(
      screen.getByRole("button", { name: "Unpublish template" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Publish template" }),
    ).not.toBeInTheDocument();
  });
});

describe("QuizshowTemplateDetails change note and last publish", () => {
  beforeEach(() => {
    resetQuizshowDemoStore();
  });

  it("shows the last publish under the status line once a later save moved it", async () => {
    const sameDayView = await renderDetails(
      QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory,
    );
    // Published and last published on the same day: the status line says it once.
    expect(screen.queryByText(/^Last published/)).not.toBeInTheDocument();
    sameDayView.unmount();

    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.eurovision);
    expect(panelStatusLine()).toHaveTextContent(
      /^Published .*2026 by Rui Marçal$/,
    );
    expect(
      await screen.findByText(/^Last published .*2026$/),
    ).toBeInTheDocument();
  });

  it("puts the What changed note, trimmed, in what a save sends", async () => {
    const user = userEvent.setup();
    let latestDraft: QuizshowTemplateDraft | null = null;
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory, {
      onDraft: (templateDraft) => {
        latestDraft = templateDraft;
      },
    });
    const noteGroup = screen.getByRole("group", { name: "What changed" });
    const [englishNote, portugueseNote] =
      within(noteGroup).getAllByRole("textbox");
    if (!englishNote || !portugueseNote) throw new Error("no note fields");
    expect(englishNote).toHaveValue("");

    await user.type(englishNote, "Fixed the Stonewall date  ");
    await user.type(portugueseNote, " Corrigimos a data de Stonewall");

    const draft = latestDraft as QuizshowTemplateDraft | null;
    expect(draft?.isUnsaved).toBe(true);
    expect(draft?.changeNote.en).toBe("Fixed the Stonewall date  ");
    expect(draft?.fieldsToSave?.changeNote).toEqual({
      en: "Fixed the Stonewall date",
      pt: "Corrigimos a data de Stonewall",
    });
  });

  it("counts the What changed note in code points and leaves room by code points", async () => {
    const user = userEvent.setup();
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory);
    const noteGroup = screen.getByRole("group", { name: "What changed" });
    const [englishNote] = within(noteGroup).getAllByRole("textbox");
    if (!englishNote) throw new Error("no English note field");
    expect(englishNote).toHaveAttribute("maxlength", "300");

    // An astral character (U+1F308) is one code point and two UTF-16 units.
    const astralCharacter = String.fromCodePoint(0x1f308);
    await user.click(englishNote);
    await user.paste(astralCharacter.repeat(10));

    expect(within(noteGroup).getByText("10/300")).toBeInTheDocument();
    // 20 units typed, plus one unit for each of the 290 code points left.
    expect(englishNote).toHaveAttribute("maxlength", "310");
    expect(
      within(noteGroup).queryByText(
        "Notes hold up to 300 characters, so the end was cut",
      ),
    ).not.toBeInTheDocument();
  });

  it("cuts a long paste at 300 and says so in a helper line, keeping the note valid", async () => {
    const user = userEvent.setup();
    let latestDraft: QuizshowTemplateDraft | null = null;
    await renderDetails(QUIZSHOW_DEMO_TEMPLATE_IDS.prideHistory, {
      onDraft: (templateDraft) => {
        latestDraft = templateDraft;
      },
    });
    const noteGroup = screen.getByRole("group", { name: "What changed" });
    const [englishNote] = within(noteGroup).getAllByRole("textbox");
    if (!englishNote) throw new Error("no English note field");

    await user.click(englishNote);
    await user.paste("a".repeat(301));

    const draft = latestDraft as QuizshowTemplateDraft | null;
    expect(draft?.changeNote.en).toBe("a".repeat(300));
    expect(within(noteGroup).getByText("300/300")).toBeInTheDocument();
    const cutLine = await within(noteGroup).findByText(
      "Notes hold up to 300 characters, so the end was cut",
    );
    expect(englishNote).not.toHaveAttribute("aria-invalid", "true");
    expect(englishNote.getAttribute("aria-describedby")).toContain(cutLine.id);

    // The next edit retires the line.
    await user.type(englishNote, "{Backspace}");
    await waitFor(() =>
      expect(
        within(noteGroup).queryByText(
          "Notes hold up to 300 characters, so the end was cut",
        ),
      ).not.toBeInTheDocument(),
    );
  });

  it("counts a space typed at the end of the saved note as no change", async () => {
    const user = userEvent.setup();
    let latestDraft: QuizshowTemplateDraft | null = null;
    const { response } = await renderDetails(
      QUIZSHOW_DEMO_TEMPLATE_IDS.eurovision,
      {
        onDraft: (templateDraft) => {
          latestDraft = templateDraft;
        },
      },
    );
    const savedNote = response.template.changeNote;
    const englishNote = screen.getByDisplayValue(savedNote.en);

    await user.type(englishNote, " ");

    const draft = latestDraft as QuizshowTemplateDraft | null;
    expect(draft?.changeNote.en).toBe(`${savedNote.en} `);
    expect(draft?.isUnsaved).toBe(false);
    expect(draft?.fieldsToSave?.changeNote).toEqual(savedNote);
  });
});
