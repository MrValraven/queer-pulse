import { describe, expect, it } from "vitest";
import {
  canReactInThread,
  canStarInThread,
  hasLeftGroupThread,
} from "./threadMessageActions";

describe("threadMessageActions (ENG-762, ENG-763)", () => {
  const activeGroup = { isGroup: true, hasLeft: false };
  const departedGroup = { isGroup: true, hasLeft: true };
  const removedPersonaMailbox = { isGroup: false, isMailboxReadOnly: true };

  it("reads a departed member only from a group they left", () => {
    expect(hasLeftGroupThread(departedGroup)).toBe(true);
    expect(hasLeftGroupThread(activeGroup)).toBe(false);
    expect(hasLeftGroupThread({ isGroup: false, hasLeft: true })).toBe(false);
  });

  it("keeps reactions on for a seated member and a plain direct thread", () => {
    expect(canReactInThread(activeGroup)).toBe(true);
    expect(canReactInThread({})).toBe(true);
  });

  it("turns reactions off in a group the member left", () => {
    expect(canReactInThread(departedGroup)).toBe(false);
  });

  it("turns reactions off in a removed persona's mailbox", () => {
    expect(canReactInThread(removedPersonaMailbox)).toBe(false);
  });

  it("offers a departed member Unstar and never Star", () => {
    expect(canStarInThread(departedGroup, true)).toBe(true);
    expect(canStarInThread(departedGroup, false)).toBe(false);
    expect(canStarInThread(activeGroup, false)).toBe(true);
    expect(canStarInThread(removedPersonaMailbox, false)).toBe(true);
  });
});
