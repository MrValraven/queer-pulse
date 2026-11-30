import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import { awaitCatalog } from "../../test/awaitCatalog";
import type { ListingPhotoFraming } from "./api/directory.api";
import {
  DirectoryGalleryZoomStrip,
  type DirectoryGalleryZoomStripProps,
} from "./DirectoryGalleryZoomStrip";

const FRAMING: ListingPhotoFraming = { focusX: 0.5, focusY: 0.5, zoom: 1.5 };

async function renderStrip(
  overrides: Partial<DirectoryGalleryZoomStripProps> = {},
) {
  render(
    <I18nProvider>
      <DirectoryGalleryZoomStrip
        isVisible
        isLocked={false}
        index={0}
        framing={FRAMING}
        onFramingChange={vi.fn()}
        {...overrides}
      />
    </I18nProvider>,
  );
  await awaitCatalog("marketing");
}

describe("DirectoryGalleryZoomStrip", () => {
  it("keeps the gallery label when no override is given", async () => {
    await renderStrip();
    expect(
      await screen.findByRole("slider", { name: "Zoom photo 1" }),
    ).toBeInTheDocument();
  });

  it("uses the caller's label and value text when given", async () => {
    await renderStrip({ ariaLabel: "Zoom your photo", valueText: "1.5x" });
    const slider = await screen.findByRole("slider", {
      name: "Zoom your photo",
    });
    expect(slider).toHaveAttribute("aria-valuetext", "1.5x");
  });
});
