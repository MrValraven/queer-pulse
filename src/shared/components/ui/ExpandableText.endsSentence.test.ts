import { describe, expect, it } from "vitest";
import { endsSentenceAt } from "./expandableTextSentenceEnd";

/** The index of the last non-whitespace character in `visible`, which is what
 *  the DOM measure hands over as the last character the reader can see. */
function endsSentenceAfter(visible: string, hiddenRest = " more words") {
  const lastVisibleIndex = visible.trimEnd().length - 1;
  return endsSentenceAt(visible + hiddenRest, lastVisibleIndex);
}

describe("endsSentenceAt", () => {
  it.each([
    ["a full stop", "it rings in my ears."],
    ["an exclamation mark", "see you there!"],
    ["a question mark", "who is coming?"],
    ["an ellipsis character", "and then…"],
    ["three dots", "and then..."],
    ["a closing curly quote", "she said “bye.”"],
    ["a closing straight quote", 'she said "bye."'],
    ["a closing bracket", "(it was loud.)"],
    ["Portuguese guillemets", "disse «até amanhã.»"],
    ["a French spaced guillemet", "il a dit « salut. »"],
    ["a German closing quote", "sie sagte „Tschüss.“"],
    ["an ideographic full stop", "こんにちは。"],
  ])("is true after %s", (_label, visible) => {
    expect(endsSentenceAfter(visible)).toBe(true);
  });

  it.each([
    ["a word", "it rings in my"],
    ["a comma", "loud music,"],
    ["a closing bracket with no terminal", "(it was loud)"],
    ["a possessive apostrophe", "the dogs'"],
    ["a colon", "three things:"],
  ])("is false after %s", (_label, visible) => {
    expect(endsSentenceAfter(visible)).toBe(false);
  });

  it("is false when the line breaks inside a word right after a dot", () => {
    expect(endsSentenceAfter("visit queerpulse.", "example/members")).toBe(
      false,
    );
  });

  it("is true when the visible text is the whole text", () => {
    expect(endsSentenceAfter("all of it.", "")).toBe(true);
  });

  it("is false for an index outside the text", () => {
    expect(endsSentenceAt("done.", -1)).toBe(false);
    expect(endsSentenceAt("done.", 5)).toBe(false);
  });
});
