import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiPlus } from "react-icons/fi";
import {
  Button,
  Collapse,
  CollapseListItem,
} from "../../../../shared/components/ui";
import { useUnsavedChangesGuard } from "../../../../shared/hooks/useUnsavedChangesGuard";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaTitle,
  type CinemaContentNote,
} from "../../../cinema/api/cinema.types";
import { movedIds } from "../../studioAdmin.model";
import { AdminPanel } from "../../ui";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useReplaceCinemaAdminContentNotes } from "../hooks/useCinemaAdminCaptionMutations";
import { CinemaAdminContentNoteRow } from "./CinemaAdminContentNoteRow";
import {
  areContentNoteDraftsChanged,
  contentNoteDraftErrorsOf,
  contentNoteDraftsOf,
  contentNotesBodyOf,
  emptyContentNoteDraft,
  hasContentNoteErrors,
  type CinemaContentNoteDraft,
} from "./cinemaTimecodeInput";
import css from "./CinemaAdminFilmParts.module.css";

const NO_ERRORS = {};

/** The film's content notes as one editable list, saved together: the server
 *  replaces the whole list, in this order, on "Save content notes". */
export function CinemaAdminContentNotes({
  title,
}: {
  title: AdminCinemaTitle;
}) {
  const { t } = useTranslation();
  const fullReasonId = useId();
  const replace = useReplaceCinemaAdminContentNotes(title.id);
  const [savedNotes, setSavedNotes] = useState<CinemaContentNote[]>(
    title.contentNotes,
  );
  const [drafts, setDrafts] = useState<CinemaContentNoteDraft[]>(() =>
    contentNoteDraftsOf(title.contentNotes),
  );
  const [isCheckShown, setIsCheckShown] = useState(false);
  const [saveError, setSaveError] = useState<unknown>(null);
  const newKeyCount = useRef(0);
  const listRef = useRef<HTMLOListElement>(null);
  const [focusRequest, setFocusRequest] = useState(0);
  const isDirty = areContentNoteDraftsChanged(drafts, savedNotes);

  // A fresh read of the film (a save, or the editor's polling) replaces the
  // list unless staff are part way through changing it.
  if (title.contentNotes !== savedNotes) {
    setSavedNotes(title.contentNotes);
    if (!isDirty) setDrafts(contentNoteDraftsOf(title.contentNotes));
  }

  // A refused save takes staff to the first field that needs them.
  useEffect(() => {
    if (focusRequest === 0) return;
    listRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [focusRequest]);

  useUnsavedChangesGuard({
    active: isDirty,
    confirmMessage: t("admin:cinema.notes.leaveGuard"),
  });

  const isFull = drafts.length >= CINEMA_LIMITS.contentNotesMax;
  const errorsByKey = new Map(
    drafts.map((draft) => [draft.key, contentNoteDraftErrorsOf(draft)]),
  );

  function changeDraft(
    key: string,
    field: Exclude<keyof CinemaContentNoteDraft, "key">,
    value: string,
  ) {
    setDrafts((previous) =>
      previous.map((draft) =>
        draft.key === key ? { ...draft, [field]: value } : draft,
      ),
    );
  }

  function addDraft() {
    if (isFull) return;
    newKeyCount.current += 1;
    const key = `new-note-${newKeyCount.current}`;
    setDrafts((previous) => [...previous, emptyContentNoteDraft(key)]);
  }

  function moveDraft(key: string, targetIndex: number) {
    const keys = drafts.map((draft) => draft.key);
    const nextKeys = movedIds(keys, key, targetIndex);
    if (!nextKeys) return;
    const draftByKey = new Map(drafts.map((draft) => [draft.key, draft]));
    setDrafts(nextKeys.flatMap((nextKey) => draftByKey.get(nextKey) ?? []));
  }

  function save() {
    if (replace.isPending) return;
    setIsCheckShown(true);
    const hasErrors = [...errorsByKey.values()].some(hasContentNoteErrors);
    if (hasErrors) {
      setFocusRequest((request) => request + 1);
      return;
    }
    setSaveError(null);
    replace.mutate(
      { notes: contentNotesBodyOf(drafts) },
      {
        onSuccess: (saved) => {
          setIsCheckShown(false);
          setSavedNotes(saved.contentNotes);
          setDrafts(contentNoteDraftsOf(saved.contentNotes));
        },
        onError: setSaveError,
      },
    );
  }

  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.notes.saveFailed",
    saveError,
  );

  return (
    <AdminPanel
      title={t("admin:cinema.notes.heading")}
      description={t("admin:cinema.notes.hint")}
    >
      <ol ref={listRef} className={css.list}>
        <AnimatePresence initial={false}>
          {drafts.map((draft, index) => (
            <CollapseListItem key={draft.key}>
              <CinemaAdminContentNoteRow
                draft={draft}
                index={index}
                count={drafts.length}
                errors={
                  isCheckShown
                    ? (errorsByKey.get(draft.key) ?? NO_ERRORS)
                    : NO_ERRORS
                }
                onChange={(field, value) =>
                  changeDraft(draft.key, field, value)
                }
                onMove={(targetIndex) => moveDraft(draft.key, targetIndex)}
                onRemove={() =>
                  setDrafts((previous) =>
                    previous.filter((candidate) => candidate.key !== draft.key),
                  )
                }
              />
            </CollapseListItem>
          ))}
        </AnimatePresence>
      </ol>
      <Collapse isOpen={isFull}>
        <p id={fullReasonId} className={css.fieldHint}>
          {t("admin:cinema.notes.full")}
        </p>
      </Collapse>
      <Collapse isOpen={failureLine !== null}>
        <p className={css.error} role="alert">
          {failureLine}
        </p>
      </Collapse>
      <div className={css.footerActions}>
        <Button
          variant="ghost"
          size="sm"
          aria-disabled={isFull || undefined}
          aria-describedby={isFull ? fullReasonId : undefined}
          onClick={addDraft}
        >
          <FiPlus aria-hidden /> {t("admin:cinema.notes.addCta")}
        </Button>
        <Button
          variant="primary"
          size="sm"
          aria-disabled={!isDirty || replace.isPending || undefined}
          aria-busy={replace.isPending || undefined}
          onClick={() => {
            if (isDirty) save();
          }}
        >
          {t("admin:cinema.notes.saveCta")}
        </Button>
      </div>
    </AdminPanel>
  );
}
