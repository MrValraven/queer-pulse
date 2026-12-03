import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ConversationMediaError } from "./ConversationMediaStates";
import { MessagesEmptyPanel } from "./MessagesEmptyPanel";
import { WhoReactedList } from "./WhoReactedList";

/**
 * ENG-768: a thread surface refused for a mailbox seat the member left
 * (403 `IDENTITY_NOT_STAFF`) names that cause. Each label reads as its
 * catalog key, so the queries below name the line.
 */

vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const NOT_STAFF_KEY = "messages:mailbox.actionError.notStaff";
const RETRY_LABEL = "common:error.retry";

describe("thread pane for a departed mailbox seat", () => {
  it("names the seat cause under the unavailable title", () => {
    render(<MessagesEmptyPanel status="notStaff" />);
    expect(
      screen.getByText("messages:conversation.unavailableTitle"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("messages:conversation.notStaffBody"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("messages:conversation.unavailableBody"),
    ).not.toBeInTheDocument();
  });

  it("keeps the general line for any other refusal", () => {
    render(<MessagesEmptyPanel status="unavailable" />);
    expect(
      screen.getByText("messages:conversation.unavailableBody"),
    ).toBeInTheDocument();
  });
});

describe("media gallery error for a departed mailbox seat", () => {
  it("names the seat cause and offers no retry", () => {
    render(<ConversationMediaError onRetry={vi.fn()} isSeatLost />);
    expect(screen.getByRole("alert")).toHaveTextContent(NOT_STAFF_KEY);
    expect(
      screen.queryByRole("button", { name: RETRY_LABEL }),
    ).not.toBeInTheDocument();
  });

  it("keeps the retry for any other failure", () => {
    const onRetry = vi.fn();
    render(<ConversationMediaError onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "messages:mediaGallery.error",
    );
    fireEvent.click(screen.getByRole("button", { name: RETRY_LABEL }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("who reacted error for a departed mailbox seat", () => {
  const listProps = {
    reactors: [],
    isLoading: false,
    isError: true,
    onRetry: vi.fn(),
    pendingRemovalKeys: [],
  };

  it("names the seat cause and offers no retry", () => {
    render(<WhoReactedList {...listProps} isSeatLost />);
    expect(screen.getByRole("alert")).toHaveTextContent(NOT_STAFF_KEY);
    expect(
      screen.queryByRole("button", { name: RETRY_LABEL }),
    ).not.toBeInTheDocument();
  });

  it("keeps the general line and the retry for any other failure", () => {
    render(<WhoReactedList {...listProps} />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "messages:reactors.error",
    );
    expect(
      screen.getByRole("button", { name: RETRY_LABEL }),
    ).toBeInTheDocument();
  });
});
