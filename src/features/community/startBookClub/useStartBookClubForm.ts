import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookClubPath } from "../../../app/routeMap";
import { useAuth } from "../../../app/providers/authContext";
import { useCommunityMembership } from "../../../app/providers/useCommunityMembership";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { ApiError } from "../../../shared/api/client";
import { apiErrorCode } from "../../../shared/api/causeErrorKey";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useCreateCommunity } from "../../communities/api/useCommunityMutations";
import { communityErrorText } from "../../communities/communityErrors";
import { useCommunityCopy } from "../../communities/useCommunityCopy";
import { createCommunityRecord } from "../../communities/startCommunity/createdCommunities.store";
import { ownerStewardFrom } from "../../communities/startCommunity/useCommunityForm";
import {
  bookClubCreateDto,
  bookClubDemoDraft,
  defaultBookClubCity,
  emptyBookClubDraft,
  missingBookClubFields,
  type StartBookClubDraft,
  type StartBookClubMissing,
} from "./startBookClub.model";
import {
  clearBookClubDraft,
  readBookClubDraft,
  writeBookClubDraft,
} from "./bookClubDraftStorage";

/** How long the form waits after the last keystroke before saving the draft. */
const DRAFT_SAVE_DELAY_MS = 400;

const NOW_READING_REQUIRED_CODE = "book_club_now_reading_required";

export interface StartBookClubFormState {
  draft: StartBookClubDraft;
  set: (patch: Partial<StartBookClubDraft>) => void;
  missing: StartBookClubMissing[];
  hasTriedSubmit: boolean;
  isSubmitting: boolean;
  handleError: string | null;
  bookError: string | null;
  isDraftRestored: boolean;
  clearDraft: () => void;
  submit: () => void;
}

/** The "Start a book club" form's state: the draft (saved in this browser as
 *  it changes), what is still missing, and the create call for both modes. */
export function useStartBookClubForm(): StartBookClubFormState {
  const { t, language } = useCommunityCopy();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { demoMode } = useDemoMode();
  const { user } = useAuth();
  const { createOwned } = useCommunityMembership();
  const createMutation = useCreateCommunity();
  const ownerSlug = user?.profile.slug ?? "";

  const [restoredDraft] = useState(() => readBookClubDraft(ownerSlug));
  const [draft, setDraft] = useState<StartBookClubDraft>(
    restoredDraft ?? emptyBookClubDraft(defaultBookClubCity(language)),
  );
  const [isDraftRestored, setIsDraftRestored] = useState(
    restoredDraft !== null,
  );
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);
  const [handleError, setHandleError] = useState<string | null>(null);
  const [serverBookError, setServerBookError] = useState<string | null>(null);
  const hasPendingSaveRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Saves the draft once typing pauses. Only an edit queues a save, so
  // opening the form never writes an empty draft.
  useEffect(() => {
    if (!hasPendingSaveRef.current) return;
    const saveTimer = setTimeout(() => {
      // A submit inside the delay already forgot the draft; writing it now
      // would bring the created club back as an unsent draft.
      if (!hasPendingSaveRef.current) return;
      hasPendingSaveRef.current = false;
      writeBookClubDraft(ownerSlug, draft);
    }, DRAFT_SAVE_DELAY_MS);
    saveTimerRef.current = saveTimer;
    return () => clearTimeout(saveTimer);
  }, [draft, ownerSlug]);

  // Leaving the page inside the save delay still keeps the last keystrokes.
  const latestDraftRef = useRef(draft);
  useEffect(() => {
    latestDraftRef.current = draft;
  }, [draft]);
  useEffect(() => {
    const pendingSave = hasPendingSaveRef;
    const latestDraft = latestDraftRef;
    return () => {
      if (pendingSave.current)
        writeBookClubDraft(ownerSlug, latestDraft.current);
    };
  }, [ownerSlug]);

  const missing = useMemo(() => missingBookClubFields(draft), [draft]);

  const set = (patch: Partial<StartBookClubDraft>) => {
    hasPendingSaveRef.current = true;
    setDraft((current) => ({ ...current, ...patch }));
    if (patch.handle !== undefined) setHandleError(null);
    if (patch.book !== undefined) setServerBookError(null);
  };

  const forgetDraft = () => {
    hasPendingSaveRef.current = false;
    if (saveTimerRef.current !== null) clearTimeout(saveTimerRef.current);
    clearBookClubDraft(ownerSlug);
  };

  const clearDraft = () => {
    forgetDraft();
    setDraft(emptyBookClubDraft(defaultBookClubCity(language)));
    setIsDraftRestored(false);
    setHasTriedSubmit(false);
    setHandleError(null);
    setServerBookError(null);
  };

  const landOnCreated = (slug: string, name: string) => {
    forgetDraft();
    showToast(
      t("communities:bookClub.start.createdToast", { name }),
      "success",
    );
    void navigate(bookClubPath(slug));
  };

  const showCreateError = (error: Error) => {
    // A taken address is one fixable thing, so the handle field names it.
    if (error instanceof ApiError && error.status === 409) {
      setHandleError(t("communities:bookClub.start.handleTaken"));
      return;
    }
    if (apiErrorCode(error) === NOW_READING_REQUIRED_CODE) {
      setServerBookError(t("communities:error.bookClubNowReadingRequired"));
      return;
    }
    showToast(communityErrorText(t, error), "error");
  };

  const submit = () => {
    setHasTriedSubmit(true);
    if (missing.length > 0 || createMutation.isPending) return;
    if (demoMode) {
      const record = createCommunityRecord(
        bookClubDemoDraft(draft, t, ownerStewardFrom(user)),
        ownerSlug,
        "book_club",
      );
      createOwned(record.slug);
      landOnCreated(record.slug, record.name);
      return;
    }
    createMutation.mutate(bookClubCreateDto(draft, t), {
      onSuccess: (createdClub) => {
        if (createdClub) landOnCreated(createdClub.slug, createdClub.name);
      },
      onError: showCreateError,
    });
  };

  const isBookMissing = hasTriedSubmit && missing.includes("book");
  const bookError =
    serverBookError ??
    (isBookMissing ? t("communities:error.bookClubNowReadingRequired") : null);

  return {
    draft,
    set,
    missing,
    hasTriedSubmit,
    isSubmitting: createMutation.isPending,
    handleError,
    bookError,
    isDraftRestored,
    clearDraft,
    submit,
  };
}
