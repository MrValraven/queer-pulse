import { describe, expect, it } from "vitest";
import {
  cafeLisboaFatimaConversation,
  estudioNorteDanielConversation,
} from "./demoBusinessThreads.data";
import type { Conversation } from "./data";

function pinFlags(conversation: Conversation): Array<boolean | undefined> {
  return conversation.messages.flatMap((bucket) =>
    bucket.items.map((message) => message.canPin),
  );
}

describe("demo removed persona thread (ENG-763)", () => {
  it("offers no Pin on a persona moderation removed, as the server does", () => {
    const flags = pinFlags(estudioNorteDanielConversation);
    expect(flags.length).toBeGreaterThan(0);
    expect(flags.every((canPin) => canPin === false)).toBe(true);
  });

  it("keeps Pin on a mailbox still standing", () => {
    expect(pinFlags(cafeLisboaFatimaConversation)).toContain(true);
  });
});
