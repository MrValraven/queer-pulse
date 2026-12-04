import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../../app/providers/I18nProvider";
import { blankDraft } from "./quizshowDraft";
import { QuizshowTryItButton } from "./QuizshowTryItButton";

const harness = vi.hoisted(() => ({ hasDryRunModuleLoaded: false }));

vi.mock("./QuizshowDryRun", () => {
  harness.hasDryRunModuleLoaded = true;
  return {
    QuizshowDryRun: () => <div role="dialog" />,
  };
});

function renderButton() {
  return render(
    <MemoryRouter>
      <I18nProvider>
        <QuizshowTryItButton
          draft={blankDraft("en")}
          pickedPreviewUrls={new Map()}
          problems={[]}
        />
      </I18nProvider>
    </MemoryRouter>,
  );
}

describe("QuizshowTryItButton loads the try-out on first open", () => {
  it("does not load the dry run module while the try-out is closed, and loads it on open", async () => {
    renderButton();
    await Promise.resolve();

    expect(harness.hasDryRunModuleLoaded).toBe(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button"));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(harness.hasDryRunModuleLoaded).toBe(true);
  });
});
