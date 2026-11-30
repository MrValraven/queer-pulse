import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { ContinueWatching, MeetTheMakers } from "./CinemaShortsShelves";

describe("CinemaShortsShelves", () => {
  it("hides continue watching and makers when empty", async () => {
    const { container } = render(
      <TestProviders>
        <ContinueWatching items={[]} linkTo="/x" />
        <MeetTheMakers makers={[]} linkTo="/x" />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    expect(container.textContent).toBe("");
  });
});
