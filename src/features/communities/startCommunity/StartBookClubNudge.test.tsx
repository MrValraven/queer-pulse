import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { StartBookClubNudge } from "./StartBookClubNudge";

describe("StartBookClubNudge", () => {
  it("links the wizard to the book club form", async () => {
    render(
      <TestProviders>
        <StartBookClubNudge />
      </TestProviders>,
    );
    await awaitCatalog("communities");

    expect(
      screen.getByRole("link", { name: "Use the book club form" }),
    ).toHaveAttribute("href", "/book-clubs/new");
  });
});
