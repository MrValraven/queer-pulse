import { useState } from "react";
import { apiErrorCode } from "../../shared/api/causeErrorKey";
import { communityErrorText } from "./communityErrors";
import { isBookClub } from "./communityKind";
import type { CommunityDraft } from "./startCommunity/startCommunity.data";
import { useCommunityCopy } from "./useCommunityCopy";

const NOW_READING_REQUIRED_CODE = "book_club_now_reading_required";

export interface NowReadingGuard {
  /** The cause line under the Now reading field. Null until a save is held
   *  or refused for the book. */
  nowReadingError: string | null;
  /** The draft setter, which also drops the cause line once the member edits
   *  the Now reading field. */
  setDraftFields: (patch: Partial<CommunityDraft>) => void;
  /** Holds a save of a book club with a blank book, with the cause under the
   *  field, before the server refuses it. Returns true when the save is held.
   *  Any other save clears the line and returns false. */
  isSaveHeldForBook: (nowReading: string) => boolean;
  /** Puts the server's "book is required" refusal on its field. Returns true
   *  when this error was that refusal, false for every other error. */
  isRefusalForBook: (saveError: unknown) => boolean;
}

/** The book club rule of the edit modal: a book club names the book it is
 *  reading, so Save is held for a blank one and the server's refusal for it
 *  lands on the same field. */
export function useNowReadingGuard(
  set: (patch: Partial<CommunityDraft>) => void,
): NowReadingGuard {
  const { t, kind } = useCommunityCopy();
  const [nowReadingError, setNowReadingError] = useState<string | null>(null);

  const setDraftFields = (patch: Partial<CommunityDraft>) => {
    if ("nowReading" in patch) setNowReadingError(null);
    set(patch);
  };

  const isSaveHeldForBook = (nowReading: string) => {
    if (isBookClub(kind) && !nowReading.trim()) {
      setNowReadingError(t("communities:error.bookClubNowReadingRequired"));
      return true;
    }
    setNowReadingError(null);
    return false;
  };

  const isRefusalForBook = (saveError: unknown) => {
    if (apiErrorCode(saveError) !== NOW_READING_REQUIRED_CODE) return false;
    setNowReadingError(communityErrorText(t, saveError));
    return true;
  };

  return {
    nowReadingError,
    setDraftFields,
    isSaveHeldForBook,
    isRefusalForBook,
  };
}
