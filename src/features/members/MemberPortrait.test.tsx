import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { MemberCardBody } from "./MemberCardBody";
import { MemberPortrait } from "./MemberPortrait";

describe("MemberPortrait framing", () => {
  it("frames the photo with the saved focal point and zoom", () => {
    render(
      <MemberPortrait
        initials="AL"
        src="https://x/a.png"
        alt="Ada"
        framing={{ focusX: 0.25, focusY: 0.6, zoom: 2 }}
      />,
    );
    const image = screen.getByAltText("Ada");
    expect(image.style.getPropertyValue("--frame-x")).toBe("25%");
    expect(image.style.getPropertyValue("--frame-y")).toBe("60%");
    expect(image.style.getPropertyValue("--frame-zoom")).toBe("2");
  });

  it("keeps today's fixed placement when there is no framing", () => {
    render(<MemberPortrait initials="AL" src="https://x/a.png" alt="Ada" />);
    const image = screen.getByAltText("Ada");
    expect(image.style.getPropertyValue("--frame-x")).toBe("");
    expect(image.style.getPropertyValue("--frame-zoom")).toBe("");
  });

  it("hands its image element to an editor through imageRef", () => {
    const imageRef = createRef<HTMLImageElement>();
    render(
      <MemberPortrait
        initials="AL"
        src="https://x/a.png"
        alt="Ada"
        imageRef={imageRef}
      />,
    );
    expect(imageRef.current).toBe(screen.getByAltText("Ada"));
  });

  it("shows the initials and no framing when the photo fails", () => {
    render(
      <MemberPortrait
        initials="AL"
        src="https://x/a.png"
        alt="Ada"
        framing={{ focusX: 0.25, focusY: 0.6, zoom: 2 }}
      />,
    );
    fireEvent.error(screen.getByAltText("Ada"));
    expect(screen.queryByAltText("Ada")).toBeNull();
    expect(screen.getByText("AL")).toBeTruthy();
  });
});

describe("MemberCardBody portrait slot", () => {
  it("puts a portrait slot in the split card's photo cell", async () => {
    const { container } = render(
      <TestProviders>
        <MemberCardBody
          name="Ada Lovelace"
          initials="AL"
          tint="default"
          photo="https://x/a.png"
          meta="she/her"
          blurb="Writes about engines"
          tags={[]}
          isSplit
          portraitSlot={<span data-testid="slot" />}
        />
      </TestProviders>,
    );
    await awaitCatalog("members");
    expect(screen.getByTestId("slot")).toBeTruthy();
    expect(container.querySelector("img")).toBeNull();
  });
});
