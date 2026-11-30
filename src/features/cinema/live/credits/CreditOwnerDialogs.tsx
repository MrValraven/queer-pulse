import { useState, type CSSProperties } from "react";
import {
  Button,
  ChipSelect,
  Collapse,
  ConfirmDialog,
  Modal,
  type ChipOption,
} from "../../../../shared/components/ui";
import { useToast } from "../../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_IDENTITY_TAGS,
  type CinemaIdentityTag,
} from "../../api/cinema.types";
import {
  useRemoveMyCredit,
  useSetCreditIdentityTags,
} from "../../api/useCinemaCredits";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import { IDENTITY_TAG_LABEL_KEYS } from "../../cinemaLabels";

/** The credit a dialog acts on. `identityTags` are the member's own stored
 *  tags; they are held in dialog state only, never in a URL, key or log. */
export interface CreditOwnerTarget {
  creditId: string;
  displayName: string;
  roleLabel: string;
  filmTitle: string;
  identityTags: CinemaIdentityTag[];
}

const ACTIONS_STYLE: CSSProperties = {
  display: "flex",
  flex: 1,
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "var(--gap-xs)",
};

const CAUSE_LINE_STYLE: CSSProperties = {
  margin: "var(--gap-sm) 0 0",
  fontSize: "var(--text-13)",
  fontWeight: 600,
  lineHeight: 1.45,
  color: "var(--accent-text)",
};

/** The line naming why a credit action failed, folded in and out. It keeps
 *  the last cause while it folds away, so the text never blanks mid-motion. */
function CauseLine({ error }: { error: unknown }) {
  const { t } = useTranslation();
  const copy = error ? cinemaErrorMessageKeyOf(error) : null;
  return (
    <Collapse isOpen={copy !== null}>
      {copy && (
        <p role="alert" style={CAUSE_LINE_STYLE}>
          {t(copy.key, copy.values)}
        </p>
      )}
    </Collapse>
  );
}

function isSameTagSet(
  selectedTags: ReadonlySet<string>,
  storedTags: readonly CinemaIdentityTag[],
): boolean {
  return (
    selectedTags.size === storedTags.length &&
    storedTags.every((tag) => selectedTags.has(tag))
  );
}

/** Sets or clears the viewer's own identity tags on one credit. Opens over the
 *  film page and My Credits; mount it only while open. A failure keeps it
 *  open with the named cause. */
export function IdentityTagsDialog({
  target,
  onClose,
}: {
  target: CreditOwnerTarget;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { mutateAsync, isPending, error, reset } = useSetCreditIdentityTags();
  const [selectedTags, setSelectedTags] = useState<Set<string>>(
    () => new Set(target.identityTags),
  );

  const hasChanged = !isSameTagSet(selectedTags, target.identityTags);
  const hasStoredTags = target.identityTags.length > 0;

  const toggleTag = (tag: string) => {
    reset();
    setSelectedTags((current) => {
      const next = new Set(current);
      if (!next.delete(tag)) next.add(tag);
      return next;
    });
  };

  // The toast and the close run on the promise, so they still fire if the
  // dialog unmounts mid-request. Dismissing is blocked while it is in flight.
  const send = (identityTags: CinemaIdentityTag[]) => {
    mutateAsync({ creditId: target.creditId, identityTags }).then(
      () => {
        showToast(t("cinema:live.credit.tagsSavedToast"), "success");
        onClose();
      },
      () => {
        // The cause line reads the mutation's error.
      },
    );
  };
  const closeUnlessPending = () => {
    if (!isPending) onClose();
  };

  const options: ChipOption[] = CINEMA_IDENTITY_TAGS.map((tag) => ({
    value: tag,
    label: t(IDENTITY_TAG_LABEL_KEYS[tag]),
  }));

  return (
    <Modal
      title={t("cinema:live.credit.tagsTitle", { film: target.filmTitle })}
      sub={t("cinema:live.credit.tagsSub")}
      onClose={closeUnlessPending}
      footer={
        <div style={ACTIONS_STYLE}>
          {hasStoredTags && (
            <Button
              variant="ghost"
              disabled={isPending}
              onClick={() => send([])}
            >
              {t("cinema:live.credit.clearTagsCta")}
            </Button>
          )}
          <Button
            variant="primary"
            disabled={isPending || !hasChanged}
            onClick={() =>
              send(CINEMA_IDENTITY_TAGS.filter((tag) => selectedTags.has(tag)))
            }
          >
            {t("cinema:live.credit.saveTagsCta")}
          </Button>
        </div>
      }
    >
      <ChipSelect
        label={t("cinema:live.credit.tagsTitle", { film: target.filmTitle })}
        options={options}
        selected={selectedTags}
        onToggle={toggleTag}
      />
      <CauseLine error={error} />
    </Modal>
  );
}

/** Takes the viewer's persona off one film's credits, after a confirm. A
 *  failure keeps the dialog open with the named cause. */
export function RemoveCreditDialog({
  target,
  onClose,
  onRemoved,
}: {
  target: CreditOwnerTarget;
  onClose: () => void;
  onRemoved?: () => void;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { mutateAsync, isPending, error } = useRemoveMyCredit();

  // The toast, onRemoved and the close run on the promise, so they still fire
  // if the dialog unmounts mid-request. Dismissing is blocked while in flight.
  const remove = () => {
    mutateAsync({ creditId: target.creditId }).then(
      () => {
        showToast(t("cinema:live.credit.removedToast"), "success");
        onRemoved?.();
        onClose();
      },
      () => {
        // The cause line reads the mutation's error.
      },
    );
  };
  const closeUnlessPending = () => {
    if (!isPending) onClose();
  };

  return (
    <ConfirmDialog
      open
      tone="destructive"
      title={t("cinema:live.credit.removeTitle", { film: target.filmTitle })}
      description={t("cinema:live.credit.removeBody")}
      confirmLabel={t("cinema:live.credit.removeCta")}
      loading={isPending}
      onConfirm={remove}
      onClose={closeUnlessPending}
    >
      <CauseLine error={error} />
    </ConfirmDialog>
  );
}
