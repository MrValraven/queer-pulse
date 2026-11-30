import { fireEvent, render, screen } from "@testing-library/react";
import { Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { routes } from "../../../app/routeMap";
import { TestProviders } from "../../../test/TestProviders";
import { InlineJoinStart } from "./InlineJoinStart";

/** Stands in for the request page: prints where the visitor landed and the state they carried. */
function RequestPageProbe() {
  const location = useLocation();
  return (
    <div>
      <p data-testid="arrived-pathname">{location.pathname}</p>
      <p data-testid="arrived-search">{location.search}</p>
      <p data-testid="arrived-state">{JSON.stringify(location.state)}</p>
    </div>
  );
}

function renderInlineStart() {
  return render(
    <TestProviders initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<InlineJoinStart source="homepage_hero" />} />
        <Route path={routes.requestInvite} element={<RequestPageProbe />} />
      </Routes>
    </TestProviders>,
  );
}

async function typeNameAndSubmit(typedName: string) {
  const input = await screen.findByLabelText("What should we call you?");
  fireEvent.change(input, { target: { value: typedName } });
  fireEvent.click(screen.getByRole("button", { name: "Start my request" }));
}

describe("InlineJoinStart", () => {
  it("submits the trimmed name in router state", async () => {
    renderInlineStart();

    await typeNameAndSubmit("  Alex  ");

    expect(await screen.findByTestId("arrived-state")).toHaveTextContent(
      JSON.stringify({ requestInviteName: "Alex" }),
    );
    expect(screen.getByTestId("arrived-pathname")).toHaveTextContent(
      routes.requestInvite,
    );
  });

  it("an empty name navigates with no name", async () => {
    renderInlineStart();

    await typeNameAndSubmit("   ");

    const arrivedState = await screen.findByTestId("arrived-state");
    expect(arrivedState).not.toHaveTextContent("requestInviteName");
    expect(screen.getByTestId("arrived-pathname")).toHaveTextContent(
      routes.requestInvite,
    );
  });

  it("the name never appears in the URL", async () => {
    renderInlineStart();

    await typeNameAndSubmit("Alex");

    await screen.findByTestId("arrived-state");
    expect(screen.getByTestId("arrived-search")).not.toHaveTextContent("Alex");
    expect(screen.getByTestId("arrived-pathname")).not.toHaveTextContent(
      "Alex",
    );
  });
});
