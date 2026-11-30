import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { Modal } from "./Modal";
import styles from "./Modal.module.css";

const modalCss = readFileSync(
  "src/shared/components/ui/Modal.module.css",
  "utf8",
);

const escapeForRegex = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The body of the first top-level rule for `selector`, whitespace folded. */
const rule = (selector: string) => {
  const body =
    new RegExp(`(?:^|\\n)${escapeForRegex(selector)}\\s*\\{([^}]*)\\}`).exec(
      modalCss,
    )?.[1] ?? "";
  return body.replace(/\s+/g, " ");
};

const pixels = (body: string, property: string) => {
  const match = new RegExp(`(?:^|[ ;])${property}:\\s*(-?\\d+)px`).exec(body);
  return match ? Number(match[1]) : Number.NaN;
};

describe("Modal close button hit area", () => {
  it("renders the head close button with the 34px chip class", async () => {
    render(
      <TestProviders>
        <Modal title="A dialog" onClose={() => undefined}>
          Body
        </Modal>
      </TestProviders>,
    );
    await awaitCatalog("shared");
    const closeButton = screen.getByRole("button", { name: /close/i });
    expect(closeButton).toHaveClass(styles.modalX!);
  });

  it("extends the 34px chip to at least 44px with a transparent overlay at every width and pointer", () => {
    const chip = rule(".modalX");
    const border = pixels(chip, "border");
    const chipWidth = pixels(chip, "width");
    const chipHeight = pixels(chip, "height");
    expect(chipWidth).toBe(34);
    expect(chipHeight).toBe(34);
    expect(chip).toContain("position: relative");

    // Declared at the top level, so no media query gates it; inset is measured
    // from the padding box, inside the 1px border.
    const overlay = rule(".modalX::before");
    expect(overlay).toContain('content: ""');
    expect(overlay).toContain("position: absolute");
    const inset = -pixels(overlay, "inset");
    expect(inset).toBeGreaterThan(0);
    const borderWidth = Number.isNaN(border) ? 1 : border;
    expect(chipWidth - 2 * borderWidth + 2 * inset).toBeGreaterThanOrEqual(44);
    expect(chipHeight - 2 * borderWidth + 2 * inset).toBeGreaterThanOrEqual(44);
  });

  it("extends the sheet's 36px close chip to at least 44px as well", () => {
    const chipSize = pixels(rule(".close"), "width");
    const overlay = rule(".close::before");
    expect(overlay).toContain("position: absolute");
    expect(chipSize + 2 * -pixels(overlay, "inset")).toBeGreaterThanOrEqual(44);
  });
});
