import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { ExternalRsvpLinkField } from "./ExternalRsvpLinkField";

const FIELD_ID = "external-rsvp-link";

async function renderField({
  isOn,
  value,
  onToggle = vi.fn(),
  onChange = vi.fn(),
  isEmptyAnError,
}: {
  isOn: boolean;
  value: string;
  onToggle?: (isOn: boolean) => void;
  onChange?: (value: string) => void;
  isEmptyAnError?: boolean;
}) {
  render(
    <TestProviders>
      <ExternalRsvpLinkField
        isOn={isOn}
        onToggle={onToggle}
        value={value}
        onChange={onChange}
        fieldId={FIELD_ID}
        isEmptyAnError={isEmptyAnError}
      />
    </TestProviders>,
  );
  await awaitCatalog("gatherings");
  return { onToggle, onChange };
}

/** Holds the switch the way the wizard and the edit modal do. */
function ControlledField() {
  const [isOn, setIsOn] = useState(false);
  const [value, setValue] = useState("");
  return (
    <ExternalRsvpLinkField
      isOn={isOn}
      onToggle={setIsOn}
      value={value}
      onChange={setValue}
      fieldId={FIELD_ID}
    />
  );
}

describe("ExternalRsvpLinkField", () => {
  it("shows the link input once the switch is on", async () => {
    render(
      <TestProviders>
        <ControlledField />
      </TestProviders>,
    );
    await awaitCatalog("gatherings");
    expect(screen.queryByLabelText("RSVP link")).toBeNull();
    fireEvent.click(
      screen.getByRole("switch", { name: "RSVPs happen on another site" }),
    );
    expect(await screen.findByLabelText("RSVP link")).toBeInTheDocument();
  });

  it("clears the link when the switch goes off", async () => {
    const { onChange, onToggle } = await renderField({
      isOn: true,
      value: "https://shotgun.live/e/abc",
    });
    fireEvent.click(
      screen.getByRole("switch", { name: "RSVPs happen on another site" }),
    );
    expect(onChange).toHaveBeenCalledWith("");
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("completes a bare domain with https:// on blur", async () => {
    const { onChange } = await renderField({
      isOn: true,
      value: "shotgun.live/e/abc",
    });
    const input = screen.getByLabelText("RSVP link");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(onChange).toHaveBeenCalledWith("https://shotgun.live/e/abc");
  });

  it("names an http link as the problem under the field", async () => {
    await renderField({ isOn: true, value: "http://x.com" });
    expect(
      screen.getByText("The RSVP link must start with https://"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("RSVP link")).toHaveAttribute(
      "aria-describedby",
      `${FIELD_ID}-error`,
    );
  });

  it("asks for the link once an empty field is left", async () => {
    await renderField({ isOn: true, value: "" });
    const input = screen.getByLabelText("RSVP link");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(
      screen.getByText("Add the link where guests RSVP, or switch this off"),
    ).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("says nothing about an empty link where it saves as no link", async () => {
    await renderField({ isOn: true, value: "", isEmptyAnError: false });
    const input = screen.getByLabelText("RSVP link");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(
      screen.queryByText("Add the link where guests RSVP, or switch this off"),
    ).toBeNull();
    expect(input).toHaveAttribute("aria-invalid", "false");
  });
});
