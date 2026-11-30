import { act, render } from "@testing-library/react";
import { useEffect } from "react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { loadNamespace } from "../../../shared/i18n/catalogs";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CinemaTerms } from "../api/cinema.types";
import { DEMO_CINEMA_TERMS } from "../api/cinemaDemo.data";
import { findMoneyText } from "../testing/moneyText";

const infoState = vi.hoisted(() => ({
  terms: null as CinemaTerms | null,
  hasAccess: true,
}));

vi.mock("../api/useCinemaSubmissions", () => ({
  useCinemaSubmissionTerms: () => ({
    data: infoState.terms,
    error: null,
    isPending: false,
    isError: false,
    isRefetching: false,
    refetch: vi.fn(),
  }),
}));

vi.mock("../api/useCinemaAccess", () => ({
  useCinemaAccess: () => ({
    status: infoState.hasAccess ? "granted" : "denied",
    hasAccess: infoState.hasAccess,
    isPending: false,
    isReadFailed: false,
    readError: null,
    canManage: false,
  }),
}));

// The shell chrome has its own tests; these checks are about the pages.
vi.mock("../CinemaShell", () => ({
  CinemaShell: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const { LiveCinemaAboutPage } = await import("./LiveCinemaAboutPage");
const { LiveCinemaMembershipPage } = await import("./LiveCinemaMembershipPage");
const { LiveCinemaRightsPage } = await import("./LiveCinemaRightsPage");

function SwitchToPortuguese() {
  const { setLanguage } = useTranslation();
  useEffect(() => {
    setLanguage("pt");
  }, [setLanguage]);
  return null;
}

async function renderEnglish(page: React.ReactNode) {
  infoState.terms = DEMO_CINEMA_TERMS;
  const rendered = render(<TestProviders>{page}</TestProviders>);
  await awaitCatalog("cinema");
  return rendered;
}

describe("Live About, Membership and Rights", () => {
  it("About renders its principles and arrival steps with no money", async () => {
    await renderEnglish(<LiveCinemaAboutPage />);
    const text = document.body.textContent ?? "";
    expect(text).toContain("Free for invited members");
    expect(text).toContain("A filmmaker submits");
    expect(findMoneyText(text)).toBeNull();
    expect(document.querySelector('a[href="/cinema/browse"]')).not.toBeNull();
    expect(document.querySelector('a[href="/cinema/submit"]')).not.toBeNull();
  });

  it("Membership shows the has-access line for a granted member, with no money", async () => {
    infoState.hasAccess = true;
    await renderEnglish(<LiveCinemaMembershipPage />);
    const text = document.body.textContent ?? "";
    expect(text).toContain("You have Cinema access");
    expect(text).toContain("Our team looks at the request.");
    expect(findMoneyText(text)).toBeNull();
  });

  it("Membership hides the has-access line without a grant", async () => {
    infoState.hasAccess = false;
    await renderEnglish(<LiveCinemaMembershipPage />);
    expect(document.body.textContent).not.toContain("You have Cinema access");
    infoState.hasAccess = true;
  });

  it("Rights shows the terms version from the fixture, with no money", async () => {
    await renderEnglish(<LiveCinemaRightsPage />);
    const text = document.body.textContent ?? "";
    expect(text).toContain(DEMO_CINEMA_TERMS.version);
    expect(text).toContain(DEMO_CINEMA_TERMS.text.slice(0, 40));
    expect(findMoneyText(text)).toBeNull();
    expect(document.getElementById("terms")).not.toBeNull();
    expect(document.getElementById("faq")).not.toBeNull();
    expect(document.getElementById("contact")).not.toBeNull();
  });

  it("Rights makes no promise v1 cannot keep", async () => {
    await renderEnglish(<LiveCinemaRightsPage />);
    // The agreement text is the server's record; the promise check is about the
    // page's own copy, so the terms card is left out.
    const pageCopy = Array.from(document.body.children)
      .map((node) => {
        const clone = node.cloneNode(true) as HTMLElement;
        clone
          .querySelectorAll("#terms > div:last-child")
          .forEach((card) => card.remove());
        return clone.textContent ?? "";
      })
      .join(" ")
      .toLowerCase();
    expect(pageCopy).not.toMatch(/geo|territor|payout|statement|offline/);
  });

  it("in pt with a matching version, the translation note renders after the English record", async () => {
    const ptCatalog = await loadNamespace("pt", "cinema");
    const translation = ptCatalog["live.terms.cinemaScreening202611"];
    expect(translation).toBeTruthy();
    infoState.terms = DEMO_CINEMA_TERMS;
    render(
      <TestProviders>
        <SwitchToPortuguese />
        <LiveCinemaRightsPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    await act(async () => {
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });
    const text = document.body.textContent ?? "";
    expect(text).toContain(DEMO_CINEMA_TERMS.text.slice(0, 40));
    expect(text).toContain((translation ?? "").slice(0, 40));
  });

  it("with an unknown version in pt, only the English record renders", async () => {
    const ptCatalog = await loadNamespace("pt", "cinema");
    const translation = ptCatalog["live.terms.cinemaScreening202611"] ?? "";
    const unknownTerms: CinemaTerms = {
      ...DEMO_CINEMA_TERMS,
      version: "cinema-screening-unknown",
    };
    infoState.terms = unknownTerms;
    render(
      <TestProviders>
        <SwitchToPortuguese />
        <LiveCinemaRightsPage />
      </TestProviders>,
    );
    await awaitCatalog("cinema");
    await act(async () => {
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    });
    const text = document.body.textContent ?? "";
    expect(text).toContain(unknownTerms.text.slice(0, 40));
    expect(text).not.toContain(translation.slice(0, 40));
  });
});
