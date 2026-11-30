import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { MemberPortraitColumn } from "./MemberCardParts";

describe("MemberPortraitColumn framing", () => {
  it("passes the feed item framing to the portrait", () => {
    const { container } = render(
      <TestProviders>
        <MemberPortraitColumn
          slug="ada"
          name="Ada Lovelace"
          initials="AL"
          tint="plum"
          src="https://x/ada.png"
          framing={{ focusX: 0.3, focusY: 0.6, zoom: 2 }}
        />
      </TestProviders>,
    );
    const image = container.querySelector("img");
    expect(image?.style.getPropertyValue("--frame-y")).toBe("60%");
  });
});
