import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import { createFormatters } from "../../shared/i18n/format";
import { intlLocale } from "../../shared/i18n/locale";
import { gatheringDetails, type GatheringDetail } from "../gatherings/data";
import { gatheringPath } from "../gatherings/gatheringPaths";
import {
  EventLinkCardBody,
  EventLinkCardUnavailable,
} from "./EventLinkCardBody";

const STREET_ADDRESS = "Rua do Benformoso 112, 2.º esquerdo";

/** A demo event by slug; throws so a renamed fixture fails loudly. */
function requireFixture(slug: string): GatheringDetail {
  const fixture = gatheringDetails[slug];
  if (!fixture) throw new Error(`Missing demo gathering fixture: ${slug}`);
  return fixture;
}

/** Renders the card and waits for the lazy `messages` and `gatherings`
 *  catalogs, which paint blank until they load. */
async function renderCard(event: GatheringDetail) {
  const view = render(
    <TestProviders>
      <EventLinkCardBody event={event} />
    </TestProviders>,
  );
  await awaitCatalog("messages", "gatherings");
  return view;
}

describe("EventLinkCardBody", () => {
  it("shows the title, date and public place, and never the address or host", async () => {
    const fixture = {
      ...requireFixture("supper-club-12"),
      address: STREET_ADDRESS,
    };
    const { container } = await renderCard(fixture);

    expect(screen.getByText(fixture.title)).toBeInTheDocument();

    const time = container.querySelector("time");
    expect(time).toHaveAttribute("datetime", fixture.date.toISOString());
    const englishFormatters = createFormatters(intlLocale("en"));
    expect(time).toHaveTextContent(englishFormatters.time(fixture.date));

    expect(screen.getByText(fixture.hood)).toBeInTheDocument();
    expect(container).not.toHaveTextContent(STREET_ADDRESS);
    expect(container).not.toHaveTextContent(fixture.host);
  });

  it("links the whole card to the event page", async () => {
    const fixture = requireFixture("supper-club-12");
    await renderCard(fixture);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      gatheringPath(fixture.slug),
    );
  });

  it("shows the cancelled tag only for a cancelled event", async () => {
    const fixture = requireFixture("supper-club-12");
    const { unmount } = await renderCard(fixture);
    expect(screen.queryByText("Cancelled")).toBeNull();
    unmount();

    await renderCard({ ...fixture, cancelled: true });
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
  });

  it("drops the place line for a cancelled event", async () => {
    const fixture = requireFixture("supper-club-12");
    await renderCard({ ...fixture, cancelled: true });
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
    expect(screen.queryByText(fixture.hood)).toBeNull();
  });

  it("names the link with the title, when and public place", async () => {
    const fixture = requireFixture("supper-club-12");
    await renderCard(fixture);
    const label = screen.getByRole("link").getAttribute("aria-label") ?? "";
    const englishFormatters = createFormatters(intlLocale("en"));

    expect(label.startsWith(`Open ${fixture.title} on QueerPulse, `)).toBe(
      true,
    );
    expect(label).toContain(englishFormatters.time(fixture.date));
    expect(label.endsWith(`, ${fixture.hood}`)).toBe(true);
  });

  it("names a cancelled event's link as cancelled, with no place", async () => {
    const fixture = requireFixture("supper-club-12");
    await renderCard({ ...fixture, cancelled: true });
    const label = screen.getByRole("link").getAttribute("aria-label") ?? "";

    expect(label.endsWith(", Cancelled")).toBe(true);
    expect(label).not.toContain(fixture.hood);
  });
});

describe("EventLinkCardUnavailable", () => {
  it("names the event kind and the reason, with no event details", async () => {
    const fixture = requireFixture("supper-club-12");
    const href = gatheringPath(fixture.slug);
    const eventParam = href.slice("/gatherings/".length);
    const { container } = render(
      <TestProviders>
        <EventLinkCardUnavailable eventParam={eventParam} />
      </TestProviders>,
    );
    await awaitCatalog("messages");

    expect(screen.getByText("An event on QueerPulse")).toBeInTheDocument();
    expect(
      screen.getByText(
        "You can't open this event. It may be private, or it may have been removed.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", href);

    expect(container).not.toHaveTextContent(fixture.title);
    expect(container).not.toHaveTextContent(fixture.hood);
    expect(container.querySelector("time")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
  });
});
