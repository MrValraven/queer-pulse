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
  AdminCinemaTitle,
  CinemaContentNote,
} from "../../../cinema/api/cinema.types";
import { demoGetAdminCinemaTitle } from "../demo/cinemaAdminDemoTitles";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import { CinemaAdminContentNotes } from "./CinemaAdminContentNotes";
import { parseCinemaTimecode } from "./cinemaTimecodeInput";

const mocks = vi.hoisted(() => ({
  mutate: vi.fn<(body: unknown, handlers: unknown) => void>(),
  guard: vi.fn<(options: { active: boolean }) => void>(),
}));

vi.mock("../../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
  }),
}));
vi.mock("../../../../shared/hooks/useUnsavedChangesGuard", () => ({
  useUnsavedChangesGuard: (options: { active: boolean }) =>
    mocks.guard(options),
}));
vi.mock("../hooks/useCinemaAdminCaptionMutations", () => ({
  useReplaceCinemaAdminContentNotes: () => ({
    mutate: mocks.mutate,
    isPending: false,
  }),
}));

function Providers({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}

function noteOf(
  id: string,
  topic: string,
  position: number,
  range: [number, number] | null,
): CinemaContentNote {
  return {
    id,
    topic,
    detail: null,
    startSeconds: range?.[0] ?? null,
    endSeconds: range?.[1] ?? null,
    position,
  };
}

function titleWith(contentNotes: CinemaContentNote[]): AdminCinemaTitle {
  return {
    ...demoGetAdminCinemaTitle("demo-title-a-quiet-kind-of-thunder"),
    contentNotes,
  };
}

function lastGuardActive(): boolean | undefined {
  return mocks.guard.mock.calls.at(-1)?.[0].active;
}

describe("parseCinemaTimecode", () => {
  it("parses 1:02:05 to 3725 seconds", () => {
    expect(parseCinemaTimecode("1:02:05")).toBe(3725);
    expect(parseCinemaTimecode(" 12:04 ")).toBe(724);
    expect(parseCinemaTimecode("0:00")).toBe(0);
    expect(parseCinemaTimecode("12:4")).toBeNull();
    expect(parseCinemaTimecode("1:75")).toBeNull();
    expect(parseCinemaTimecode("")).toBeNull();
    expect(parseCinemaTimecode("ten past")).toBeNull();
  });
});

describe("CinemaAdminContentNotes", () => {
  beforeEach(() => {
    resetCinemaAdminDemoStateForTests();
    mocks.mutate.mockReset();
    mocks.guard.mockReset();
  });

  it("refuses an end before the start", async () => {
    render(<CinemaAdminContentNotes title={titleWith([])} />, {
      wrapper: Providers,
    });
    expect(lastGuardActive()).toBe(false);
    fireEvent.click(
      screen.getByRole("button", { name: "admin:cinema.notes.addCta" }),
    );
    fireEvent.change(screen.getByLabelText("admin:cinema.notes.topic"), {
      target: { value: "Gunshots" },
    });
    fireEvent.change(screen.getByLabelText("admin:cinema.notes.start"), {
      target: { value: "2:00" },
    });
    fireEvent.change(screen.getByLabelText("admin:cinema.notes.end"), {
      target: { value: "1:30" },
    });
    expect(lastGuardActive()).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: "admin:cinema.notes.saveCta" }),
    );
    expect(
      screen.getByText("admin:cinema.notes.endBeforeStart"),
    ).toBeInTheDocument();
    expect(mocks.mutate).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(screen.getByLabelText("admin:cinema.notes.end")).toHaveFocus(),
    );
  });

  it("sends the full list in order on save", () => {
    render(
      <CinemaAdminContentNotes
        title={titleWith([
          noteOf("note-a", "Strobing lights", 0, [4980, 5160]),
          noteOf("note-b", "Discussion of family rejection", 1, null),
        ])}
      />,
      { wrapper: Providers },
    );
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(2);
    expect(
      within(rows[0] as HTMLElement).getByLabelText("admin:cinema.notes.start"),
    ).toHaveValue("1:23:00");
    fireEvent.click(
      within(rows[1] as HTMLElement).getByRole("button", {
        name: "admin:cinema.notes.moveUp",
      }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "admin:cinema.notes.saveCta" }),
    );
    expect(mocks.mutate).toHaveBeenCalledTimes(1);
    expect(mocks.mutate.mock.calls[0]?.[0]).toEqual({
      notes: [
        {
          topic: "Discussion of family rejection",
          detail: null,
          startSeconds: null,
          endSeconds: null,
        },
        {
          topic: "Strobing lights",
          detail: null,
          startSeconds: 4980,
          endSeconds: 5160,
        },
      ],
    });
  });
});
