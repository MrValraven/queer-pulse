import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../../../app/providers/MotionProvider";
import type {
  AdminCinemaCredit,
  AdminCinemaTitle,
} from "../../../cinema/api/cinema.types";
import { demoGetAdminCinemaTitle } from "../demo/cinemaAdminDemoTitles";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { useCinemaAdminTitle } from "../hooks/useCinemaAdminTitles";
import { CinemaAdminFilmCredits } from "./CinemaAdminFilmCredits";

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: true }),
}));
vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
  }),
}));

const THUNDER_ID = "demo-title-a-quiet-kind-of-thunder";

function Providers({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return (
    <QueryClientProvider client={client}>
      <MotionProvider>{children}</MotionProvider>
    </QueryClientProvider>
  );
}

/** The editor's own read feeds the section, as on the film page. */
function EditorSection({ titleId }: { titleId: string }) {
  const { data } = useCinemaAdminTitle(titleId);
  return data ? <CinemaAdminFilmCredits title={data} /> : null;
}

function creditOf(
  index: number,
  overrides: Partial<AdminCinemaCredit> = {},
): AdminCinemaCredit {
  return {
    id: `credit-${index}`,
    role: "cast",
    displayName: `Cast member ${index}`,
    persona: null,
    isPersonaLinkable: false,
    position: index,
    identityTags: [],
    ...overrides,
  };
}

function titleWith(credits: AdminCinemaCredit[]): AdminCinemaTitle {
  return { ...demoGetAdminCinemaTitle(THUNDER_ID), credits };
}

const THUNDER_NAMES = ["Iara Valente", "Mateus Brandão", "Rosário Lacerda"];

function creditNames(): string[] {
  return within(screen.getByRole("list"))
    .getAllByRole("listitem")
    .map(
      (row) =>
        THUNDER_NAMES.find((name) => row.textContent?.includes(name)) ?? "",
    );
}

function rowOf(name: string): HTMLElement {
  const row = within(screen.getByRole("list"))
    .getAllByRole("listitem")
    .find((item) => item.textContent?.includes(name));
  if (!row) throw new Error(`no credit row for ${name}`);
  return row;
}

describe("CinemaAdminFilmCredits (demo)", () => {
  beforeEach(() => {
    resetCinemaAdminDemoStateForTests();
  });

  it("moves a credit up and keeps the new order", async () => {
    render(<EditorSection titleId={THUNDER_ID} />, { wrapper: Providers });
    await screen.findByText("Mateus Brandão");
    expect(creditNames()).toEqual([
      "Iara Valente",
      "Mateus Brandão",
      "Rosário Lacerda",
    ]);
    fireEvent.click(
      within(rowOf("Mateus Brandão")).getByRole("button", {
        name: "admin:cinema.credits.moveUp",
      }),
    );
    await waitFor(() =>
      expect(creditNames()).toEqual([
        "Mateus Brandão",
        "Iara Valente",
        "Rosário Lacerda",
      ]),
    );
    await waitFor(() =>
      expect(
        demoGetAdminCinemaTitle(THUNDER_ID).credits.map(
          (credit) => credit.displayName,
        ),
      ).toEqual(["Mateus Brandão", "Iara Valente", "Rosário Lacerda"]),
    );
    expect(creditNames()).toEqual([
      "Mateus Brandão",
      "Iara Valente",
      "Rosário Lacerda",
    ]);
  });

  it("links a persona and says its owners are notified", async () => {
    render(<EditorSection titleId={THUNDER_ID} />, { wrapper: Providers });
    fireEvent.click(
      await screen.findByRole("button", {
        name: "admin:cinema.credits.addCta",
      }),
    );
    const dialog = await screen.findByRole("dialog", {
      name: "admin:cinema.creditDialog.addTitle",
    });
    expect(
      within(dialog).queryByText("admin:cinema.creditDialog.ownersNotified"),
    ).not.toBeInTheDocument();
    fireEvent.click(
      within(dialog).getByRole("button", {
        name: "admin:cinema.creditDialog.linkPersona",
      }),
    );
    fireEvent.change(
      within(dialog).getByLabelText("admin:cinema.personaPicker.searchLabel"),
      { target: { value: "Tobias" } },
    );
    fireEvent.click(
      await within(dialog).findByRole(
        "button",
        { name: /Tobias Reinholt/ },
        { timeout: 2000 },
      ),
    );
    expect(
      await within(dialog).findByText(
        "admin:cinema.creditDialog.ownersNotified",
      ),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByLabelText("admin:cinema.creditDialog.displayName"),
    ).toHaveValue("Tobias Reinholt");
    fireEvent.click(
      within(dialog).getByRole("button", {
        name: "admin:cinema.creditDialog.saveCta",
      }),
    );
    await waitFor(() =>
      expect(
        demoGetAdminCinemaTitle(THUNDER_ID).credits.at(-1)?.persona?.handle,
      ).toBe("tobias-reinholt"),
    );
    expect(await screen.findByText("@tobias-reinholt")).toBeInTheDocument();
  });

  it("disables Add credit at 50 and says why", () => {
    const credits = Array.from({ length: 50 }, (_unused, index) =>
      creditOf(index),
    );
    render(<CinemaAdminFilmCredits title={titleWith(credits)} />, {
      wrapper: Providers,
    });
    const addButton = screen.getByRole("button", {
      name: "admin:cinema.credits.addCta",
    });
    expect(addButton).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByText("admin:cinema.credits.full")).toBeInTheDocument();
    fireEvent.click(addButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("marks a credit whose persona went private", () => {
    const credits = [
      creditOf(0, {
        displayName: "Sabine Oduya",
        persona: {
          id: "persona-sabine",
          handle: "sabine-oduya",
          name: "Sabine Oduya",
          kind: "filmmaker",
          avatarUrl: null,
        },
        isPersonaLinkable: false,
        identityTags: ["queer"],
      }),
      creditOf(1),
    ];
    render(<CinemaAdminFilmCredits title={titleWith(credits)} />, {
      wrapper: Providers,
    });
    const privateRow = rowOf("Sabine Oduya");
    expect(
      within(privateRow).getByText("admin:cinema.credits.unlinkable"),
    ).toBeInTheDocument();
    expect(
      within(privateRow).getByText("admin:cinema.credits.identityTags"),
    ).toBeInTheDocument();
    expect(
      within(rowOf("Cast member 1")).queryByText(
        "admin:cinema.credits.unlinkable",
      ),
    ).not.toBeInTheDocument();
  });
});
