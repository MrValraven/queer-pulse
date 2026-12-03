import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { MessageReactor } from "../../shared/contracts/contracts";
import type { ChatMessage } from "./data";
import { WhoReactedSurface } from "./WhoReactedSheet";

const MESSAGE_ID = "message-1";
const REMOVE_LABEL = "messages:reactors.removeLabel";

const OWN_REACTION: MessageReactor = {
  key: "love",
  member: { displayName: "Philippine", handle: "philippine", avatarUrl: null },
  isMine: true,
  reactedAt: null,
};

const MESSAGE = {
  id: MESSAGE_ID,
  reactions: [{ key: "love", count: 1, mine: true }],
} as unknown as ChatMessage;

// Each label reads as its catalog key, so the queries below name the line.
vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("./useCachedThreadMessages", () => ({
  useCachedThreadMessages: () => [MESSAGE],
}));

vi.mock("./api/useMessageReactors", () => ({
  useMessageReactors: () => ({
    data: [OWN_REACTION],
    isPending: false,
    isError: false,
    isFetching: false,
    refetch: vi.fn(),
  }),
}));

vi.mock("./api/useMessageActions", () => ({
  useReactionKeysInFlight: () => [],
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("who reacted remove button (ENG-767)", () => {
  it("offers the remove button on the own row when the viewer may react", () => {
    const onReactionToggle = vi.fn();
    render(
      <WhoReactedSurface
        messageId={MESSAGE_ID}
        conversationId="group-1"
        onReactionToggle={onReactionToggle}
        onClose={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: REMOVE_LABEL }));
    expect(onReactionToggle).toHaveBeenCalledWith(MESSAGE, "love", true);
  });

  it("opens read-only with no remove button when the viewer may not react", () => {
    render(
      <WhoReactedSurface
        messageId={MESSAGE_ID}
        conversationId="group-1"
        onClose={vi.fn()}
      />,
    );
    expect(screen.getByText("Philippine")).toBeTruthy();
    expect(screen.queryByRole("button", { name: REMOVE_LABEL })).toBeNull();
  });
});
