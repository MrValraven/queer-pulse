import { useCallback, useMemo } from "react";
import { useSaved, type SavedItem } from "../../../../app/providers/useSaved";
import { useToast } from "../../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { cinemaFilmPath } from "../../cinemaPaths";

const SAVED_DESCRIPTION_MAX_LENGTH = 160;

export interface FilmSaveInput {
  id: string;
  slug: string;
  title: string;
  directorsLine: string;
  durationLabel: string | null;
  synopsis: string | null;
}

/** The synopsis cut to the saved-card blurb length, ending on a whole word. */
function savedDescriptionOf(synopsis: string | null): string | undefined {
  const trimmedSynopsis = synopsis?.trim();
  if (!trimmedSynopsis) return undefined;
  if (trimmedSynopsis.length <= SAVED_DESCRIPTION_MAX_LENGTH) {
    return trimmedSynopsis;
  }
  const isCutInsideWord = !/\s/.test(
    trimmedSynopsis.charAt(SAVED_DESCRIPTION_MAX_LENGTH),
  );
  const cutText = trimmedSynopsis.slice(0, SAVED_DESCRIPTION_MAX_LENGTH);
  if (!isCutInsideWord) return cutText.trimEnd();
  const lastSpaceIndex = cutText.search(/\s\S*$/);
  return (
    lastSpaceIndex > 0 ? cutText.slice(0, lastSpaceIndex) : cutText
  ).trimEnd();
}

/** The Saved entry for a film: id `film:<title uuid>`, so a slug edit never
 *  orphans the save, and the href of the film's current slug. */
export function filmSavedItem(film: FilmSaveInput): SavedItem {
  return {
    id: `film:${film.id}`,
    kind: "film",
    title: film.title,
    href: cinemaFilmPath(film.slug),
    meta: film.directorsLine,
    readTime: film.durationLabel ?? undefined,
    description: savedDescriptionOf(film.synopsis),
  };
}

/** Save and unsave one film from the member's watchlist, with the same toasts
 *  the demo film page shows. A null film (still loading) is never saved. */
export function useFilmSave(film: FilmSaveInput | null): {
  isSaved: boolean;
  toggleSave: () => void;
} {
  const { isSaved: isItemSaved, toggleSave: toggleSavedItem } = useSaved();
  const { showToast } = useToast();
  const { t } = useTranslation();

  const filmId = film?.id ?? null;
  const isSaved = filmId !== null && isItemSaved(`film:${filmId}`);

  const filmSlug = film?.slug;
  const filmTitle = film?.title;
  const filmDirectorsLine = film?.directorsLine;
  const filmDurationLabel = film?.durationLabel;
  const filmSynopsis = film?.synopsis;
  const savedItem = useMemo(
    () =>
      filmId === null ||
      filmSlug === undefined ||
      filmTitle === undefined ||
      filmDirectorsLine === undefined
        ? null
        : filmSavedItem({
            id: filmId,
            slug: filmSlug,
            title: filmTitle,
            directorsLine: filmDirectorsLine,
            durationLabel: filmDurationLabel ?? null,
            synopsis: filmSynopsis ?? null,
          }),
    [
      filmId,
      filmSlug,
      filmTitle,
      filmDirectorsLine,
      filmDurationLabel,
      filmSynopsis,
    ],
  );

  const toggleSave = useCallback(() => {
    if (!savedItem) return;
    const isNowSaved = toggleSavedItem(savedItem);
    showToast(
      isNowSaved
        ? t("cinema:film.watchlist.addedToast")
        : t("cinema:film.watchlist.removedToast"),
      isNowSaved ? "success" : "info",
    );
  }, [savedItem, toggleSavedItem, showToast, t]);

  return { isSaved, toggleSave };
}
