import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { useSaved } from "../../../../app/providers/useSaved";
import { TestProviders } from "../../../../test/TestProviders";
import { filmSavedItem, useFilmSave, type FilmSaveInput } from "./useFilmSave";

const FILM: FilmSaveInput = {
  id: "t1",
  slug: "the-light",
  title: "The light",
  directorsLine: "Maria V.",
  durationLabel: "92 min",
  synopsis: null,
};

function wrapper({ children }: { children: ReactNode }) {
  return <TestProviders>{children}</TestProviders>;
}

describe("filmSavedItem", () => {
  it("saves a film under its id with the slug href", () => {
    expect(filmSavedItem(FILM)).toMatchObject({
      id: "film:t1",
      kind: "film",
      href: "/cinema/films/the-light",
      meta: "Maria V.",
      readTime: "92 min",
    });
  });

  it("leaves the blurb and the length off when the film has none", () => {
    const item = filmSavedItem({ ...FILM, durationLabel: null });
    expect(item.description).toBeUndefined();
    expect(item.readTime).toBeUndefined();
  });

  it("cuts a long synopsis to 160 characters on a word boundary", () => {
    const synopsis = "word ".repeat(60).trim();
    const description = filmSavedItem({ ...FILM, synopsis }).description ?? "";
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description.endsWith("word")).toBe(true);
    expect(synopsis.startsWith(description)).toBe(true);
  });
});

describe("useFilmSave", () => {
  it("toggles the film in and out of Saved", () => {
    const { result } = renderHook(
      () => ({ save: useFilmSave(FILM), saved: useSaved() }),
      { wrapper },
    );
    expect(result.current.save.isSaved).toBe(false);
    act(() => result.current.save.toggleSave());
    expect(result.current.save.isSaved).toBe(true);
    expect(result.current.saved.isSaved("film:t1")).toBe(true);
    act(() => result.current.save.toggleSave());
    expect(result.current.save.isSaved).toBe(false);
  });

  it("does nothing while the film is still loading", () => {
    const { result } = renderHook(
      () => ({ save: useFilmSave(null), saved: useSaved() }),
      { wrapper },
    );
    expect(result.current.save.isSaved).toBe(false);
    const savedBefore = result.current.saved.items.length;
    act(() => result.current.save.toggleSave());
    expect(result.current.saved.items).toHaveLength(savedBefore);
  });
});
