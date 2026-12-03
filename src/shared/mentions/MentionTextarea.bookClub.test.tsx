import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { MentionTextarea } from "./MentionTextarea";
import type { Suggestion } from "./useMentionSuggestions";

const COMMUNITY_SUGGESTIONS: Suggestion[] = [
  {
    kind: "community",
    slug: "sunday-readers",
    name: "Sunday Readers",
    initials: "SR",
    communityKind: "book_club",
  },
  {
    kind: "community",
    slug: "sunrise-swim",
    name: "Sunrise Swim",
    initials: "SS",
    communityKind: "community",
  },
];

vi.mock("./useMentionSuggestions", () => ({
  useMentionSuggestions: () => ({
    members: [],
    communities: COMMUNITY_SUGGESTIONS,
    topics: [],
    businesses: [],
    events: [],
    threads: [],
    isSettled: true,
  }),
}));

function MentionHarness() {
  const [text, setText] = useState("");
  return (
    <MentionTextarea
      value={text}
      onChange={setText}
      aria-label="Write a post"
    />
  );
}

describe("MentionTextarea book club suggestions", () => {
  it("tags a book club in community mention suggestions", async () => {
    render(
      <TestProviders>
        <MentionHarness />
      </TestProviders>,
    );
    await awaitCatalog("communities");
    // The textarea is a combobox over its suggestion list (`aria-autocomplete`).
    await userEvent.type(
      screen.getByRole("combobox", { name: "Write a post" }),
      "c/sun",
    );
    const bookClubOption = screen.getByRole("option", {
      name: /Sunday Readers/,
    });
    expect(bookClubOption).toHaveTextContent("Book club");
    const communityOption = screen.getByRole("option", {
      name: /Sunrise Swim/,
    });
    expect(communityOption).not.toHaveTextContent("Book club");
  });

  it("keeps the inserted link slug-only for a book club", async () => {
    render(
      <TestProviders>
        <MentionHarness />
      </TestProviders>,
    );
    await awaitCatalog("communities");
    const textbox = screen.getByRole("combobox", { name: "Write a post" });
    await userEvent.type(textbox, "c/sunday");
    await userEvent.click(
      screen.getByRole("option", { name: /Sunday Readers/ }),
    );
    expect(textbox).toHaveValue("c/sunday-readers ");
  });
});
