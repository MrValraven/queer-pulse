import { useState } from "react";
import {
  Button,
  ConfirmDialog,
  LoadErrorState,
  Modal,
} from "../../shared/components/ui";
import { useToast } from "../../shared/components/feedback/useToast";
import { useAccountIdentity } from "../../shared/components/layout/useAccountIdentity";
import { useCommunityCopy } from "../communities/useCommunityCopy";
import {
  useCardProgram,
  useIssueAllCards,
  useUpsertCardProgram,
} from "./api/useCardProgram";
import type { CardSkin } from "./api/cards.api";
import { cardProgrammeErrorCopy } from "./cardActionErrors";
import { CardDesignerFields } from "./CardDesignerFields";
import { CardDesignerPreview } from "./CardDesignerPreview";
import {
  cardProgramUpsertBody,
  useCardDesignerDraft,
} from "./useCardDesignerDraft";
import styles from "./CardDesignerModal.module.css";

export function CardDesignerModal({
  slug,
  communityName,
  onClose,
}: {
  slug: string;
  communityName: string;
  onClose: () => void;
}) {
  const { t } = useCommunityCopy();
  const { showToast } = useToast();
  const {
    name: viewerName,
    photo: viewerPhoto,
    pronouns: viewerPronouns,
  } = useAccountIdentity();
  const {
    program,
    isError: hasProgramFailed,
    refetch: refetchProgram,
  } = useCardProgram(slug);
  const upsert = useUpsertCardProgram(slug);
  const issueAll = useIssueAllCards(slug);
  const { draft, set, isDirty } = useCardDesignerDraft(program);
  const [isConfirmingDiscard, setIsConfirmingDiscard] = useState(false);

  // A programme that does not exist yet has nobody holding a card, so its
  // first save is also the moment the roster gets one — there is nothing to
  // surprise anyone with. Editing an EXISTING programme only saves the
  // design; issuing stays a deliberate, separately-confirmed act in
  // `ModToolsCardSection`, because a bulk issue touches real members.
  const isFirstSave = !program;
  const isSaving = upsert.isPending || issueAll.isPending;

  const requestClose = () => {
    if (isDirty && !isSaving) {
      setIsConfirmingDiscard(true);
      return;
    }
    onClose();
  };

  const save = async () => {
    try {
      const isEnabled = program?.isEnabled ?? true;
      await upsert.mutateAsync(
        cardProgramUpsertBody(
          draft,
          program,
          draft.cardName.trim() || t("cards:designer.defaultCardName"),
        ),
      );

      // First save on a live programme: hand the roster its cards, since
      // that is what starting a card programme means.
      if (isFirstSave && isEnabled) {
        const result = await issueAll.mutateAsync();
        showToast(
          t("cards:designer.saved", { count: result.issued }),
          "success",
        );
      } else if (!isEnabled) {
        showToast(t("cards:designer.savedPaused"), "success");
      } else {
        showToast(t("cards:designer.savedDesign"), "success");
      }
      onClose();
    } catch (error) {
      // Both mutations are `silentError`: this sequence has no caller left to
      // show a failure once the modal unmounts on success, so it names the
      // cause here.
      const cause = cardProgrammeErrorCopy(error);
      showToast(t(cause.key, cause.values), "error");
    }
  };

  // A failed lookup arrives as `program === null`, which is also how a
  // community that runs no programme yet arrives. Editing on that footing
  // would reset a real design to the defaults and, because `isFirstSave`
  // would be true, issue a card to every member on save. So the editor is
  // held back until the programme is actually known.
  if (hasProgramFailed) {
    return (
      <Modal
        title={t("cards:designer.ariaLabel")}
        onClose={onClose}
        className={styles.dialog}
      >
        <LoadErrorState
          onRetry={refetchProgram}
          description={t("cards:designer.loadErrorBody")}
        />
      </Modal>
    );
  }

  return (
    <>
      <Modal
        title={t("cards:designer.ariaLabel")}
        onClose={requestClose}
        className={styles.dialog}
        footer={
          <>
            <Button variant="ghost" onClick={requestClose} disabled={isSaving}>
              {t("communities:edit.cancel")}
            </Button>
            <Button
              variant="primary"
              onClick={() => void save()}
              disabled={isSaving}
            >
              {isSaving
                ? t("communities:edit.saving")
                : isFirstSave
                  ? t("cards:designer.save")
                  : t("cards:designer.saveDesign")}
            </Button>
          </>
        }
      >
        <div className={styles.body}>
          <CardDesignerPreview
            communityName={communityName}
            cardName={draft.cardName || t("cards:designer.defaultCardName")}
            skin={draft.skin}
            accentToken={draft.accentToken}
            // Cleared, freshly picked, or as saved — in that order. Falling
            // straight back to the saved crest would keep drawing a crest the
            // owner has just removed.
            crestUrl={
              draft.crestKey === ""
                ? null
                : (draft.crestPreviewUrl ?? program?.crestUrl ?? null)
            }
            backgroundPreset={draft.backgroundPreset}
            // Same order as the crest above: cleared, freshly picked, or as
            // saved.
            backgroundUrl={
              draft.backgroundKey === ""
                ? null
                : (draft.backgroundPreviewUrl ?? program?.backgroundUrl ?? null)
            }
            validityMonths={draft.validityMonths}
            serialPrefix={program?.serialPrefix}
            holderName={viewerName}
            allowsMemberPhoto={draft.allowsMemberPhoto}
            photoStyle={draft.photoStyle}
            // The owner's own avatar, so turning photos on previews a real
            // face rather than a placeholder the members will never see.
            holderAvatarUrl={viewerPhoto ?? null}
            allowsPronouns={draft.allowsPronouns}
            // The owner's own pronouns, for the same reason the avatar is
            // theirs. An owner who has set none would otherwise see nothing
            // change when they switch this on, so the PREVIEW alone names the
            // field instead. A real card never does this: an empty slot there
            // means that member has no pronouns on their profile, and putting
            // words in their mouth would be inventing an identity.
            holderPronouns={
              viewerPronouns?.trim() || t("cards:designer.pronounsStandIn")
            }
            textBackdrop={draft.textBackdrop}
          />

          <CardDesignerFields
            cardName={draft.cardName}
            onCardNameChange={(value) => set({ cardName: value })}
            skin={draft.skin}
            onSkinChange={(value: CardSkin) => set({ skin: value })}
            accentToken={draft.accentToken}
            onAccentChange={(value) => set({ accentToken: value })}
            validityMonths={draft.validityMonths}
            onValidityChange={(value) => set({ validityMonths: value })}
            crestKey={draft.crestKey}
            onCrestChange={(key) => set({ crestKey: key })}
            onCrestPreviewChange={(url) => set({ crestPreviewUrl: url })}
            backgroundPreset={draft.backgroundPreset}
            onBackgroundPresetChange={(preset) =>
              set({ backgroundPreset: preset })
            }
            backgroundKey={draft.backgroundKey}
            onBackgroundChange={(key) => set({ backgroundKey: key })}
            onBackgroundPreviewChange={(url) =>
              set({ backgroundPreviewUrl: url })
            }
            allowsMemberPhoto={draft.allowsMemberPhoto}
            onAllowsMemberPhotoChange={(allows) =>
              set({ allowsMemberPhoto: allows })
            }
            allowsPrint={draft.allowsPrint}
            onAllowsPrintChange={(allows) => set({ allowsPrint: allows })}
            photoStyle={draft.photoStyle}
            onPhotoStyleChange={(style) => set({ photoStyle: style })}
            allowsPronouns={draft.allowsPronouns}
            onAllowsPronounsChange={(allows) => set({ allowsPronouns: allows })}
            allowsSelfRenew={draft.allowsSelfRenew}
            onAllowsSelfRenewChange={(allows) =>
              set({ allowsSelfRenew: allows })
            }
            textBackdrop={draft.textBackdrop}
            onTextBackdropChange={(backdrop) => set({ textBackdrop: backdrop })}
          />
        </div>
      </Modal>

      {/* Escape, the backdrop and the X all reach `requestClose` first, so an
          in-progress design can never be thrown away by a stray click. */}
      <ConfirmDialog
        open={isConfirmingDiscard}
        onClose={() => setIsConfirmingDiscard(false)}
        onConfirm={onClose}
        tone="destructive"
        title={t("cards:designer.discard.title")}
        description={t("cards:designer.discard.body")}
        confirmLabel={t("cards:designer.discard.confirm")}
        cancelLabel={t("cards:designer.discard.cancel")}
      />
    </>
  );
}
