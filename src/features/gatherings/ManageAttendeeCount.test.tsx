import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { useCancelEvent } from "./api/useEventMutations";
import { MessageAttendeesModal } from "./MessageAttendeesModal";
import { useCancelGatheringFlow } from "./useCancelGatheringFlow";

/**
 * While the live roster has not answered, the manage page has no guest count
 * (`attendeeCount` is null). The composer's Send button and the cancel
 * confirm then state no number at all.
 */

const cancelEvent = {
  isPending: false,
  mutate: vi.fn(),
} as unknown as ReturnType<typeof useCancelEvent>;

function CancelFlowHarness({
  attendeeCount,
}: {
  attendeeCount: number | null;
}) {
  const { requestCancel, cancelDialog } = useCancelGatheringFlow({
    slug: "supper-club",
    title: "Supper club",
    attendeeCount,
    cancelEvent,
  });
  return (
    <>
      <button type="button" onClick={requestCancel}>
        open-cancel
      </button>
      {cancelDialog}
    </>
  );
}

describe("a guest count the roster has not answered", () => {
  it("leaves the number off the composer's Send button", async () => {
    render(
      <TestProviders>
        <MessageAttendeesModal
          slug="supper-club"
          attendeeCount={null}
          onClose={vi.fn()}
        />
      </TestProviders>,
    );
    await screen.findByText("Write to your guests");
    for (const button of screen.getAllByRole("button")) {
      expect(button.textContent ?? "").not.toMatch(/\d/);
    }
  });

  it("still counts the Send button once the roster answers", async () => {
    render(
      <TestProviders>
        <MessageAttendeesModal
          slug="supper-club"
          attendeeCount={10}
          onClose={vi.fn()}
        />
      </TestProviders>,
    );
    expect(await screen.findByText("Send to 10 attendees")).toBeInTheDocument();
  });

  it("leaves the number off the cancel confirm", async () => {
    render(
      <TestProviders>
        <CancelFlowHarness attendeeCount={null} />
      </TestProviders>,
    );
    fireEvent.click(screen.getByRole("button", { name: "open-cancel" }));
    await screen.findByText("Cancel it");
    expect(document.body.textContent ?? "").not.toMatch(/\d/);
  });

  it("names the count on the cancel confirm once the roster answers", async () => {
    render(
      <TestProviders>
        <CancelFlowHarness attendeeCount={10} />
      </TestProviders>,
    );
    fireEvent.click(screen.getByRole("button", { name: "open-cancel" }));
    expect(
      await screen.findByText(
        "It stays on the board marked cancelled, and 10 people holding a seat are told.",
      ),
    ).toBeInTheDocument();
  });
});
