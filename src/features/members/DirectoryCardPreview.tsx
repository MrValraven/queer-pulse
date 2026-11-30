import { useState } from "react";
import { m } from "motion/react";
import { useMotionPrefs } from "../../app/providers/motionPrefs";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useProfile } from "../../app/providers/useProfile";
import { directoryBlurb, isBlurbBorrowedFromBio } from "./directoryBlurb";
import { MemberCardBody } from "./MemberCardBody";
import { useIsMemberCardSplit } from "./memberCardLayout";
import { MemberPhotoRepositionControls } from "./MemberPhotoRepositionControls";
import { MemberPortraitEditor } from "./MemberPortraitEditor";
import { useMemberPhotoReposition } from "./useMemberPhotoReposition";
import card from "./MemberDirectoryFilterPage.module.css";
import styles from "./ProfileEdit.module.css";

/** The card swap fade: short and decelerating, the `--ease-out` curve. */
const CARD_SWAP_FADE = { duration: 0.2, ease: [0.16, 1, 0.3, 1] } as const;

/**
 * True once the card has swapped between its compact and split layouts, so
 * the page load shows the card at once and only a later swap fades in. It
 * uses React's previous-value pattern, so no effect runs.
 */
function useHasCardSwapped(isSplitShown: boolean): boolean {
  const [wasSplitShown, setWasSplitShown] = useState(isSplitShown);
  const [hasSwapped, setHasSwapped] = useState(false);
  if (wasSplitShown !== isSplitShown) {
    setWasSplitShown(isSplitShown);
    setHasSwapped(true);
  }
  return hasSwapped;
}

/**
 * The member's own directory card, rendered live from the unsaved draft, so the
 * two-line clamp, the tag overflow and the borrowed-bio fallback are all visible
 * while they type, instead of being discovered later by strangers.
 *
 * It renders the real `MemberCardBody` on purpose. If this ever becomes a
 * lookalike, it stops being a preview. For the same reason it follows the
 * directory's viewport rule: the split card on desktop, at the directory's
 * minimum split card width, and the compact card on phones.
 *
 * It also hosts photo repositioning: the member drags and zooms their photo
 * inside the tall portrait and saves the position. Only the saved photo can be
 * framed, because the framing is stored against the stored avatar and a new
 * photo in the draft does not exist on the server until the profile saves.
 * Edit mode shows the split card on every viewport, phones included, since
 * the tall portrait is the only card that renders the framing and a member
 * who only uses a phone must still be able to set it. On a phone that swap
 * fades the new card in while the wrapper eases wider, and reduced motion
 * swaps at once.
 */
export function DirectoryCardPreview() {
  const { t } = useTranslation();
  const { profile, draft } = useProfile();
  const isSplit = useIsMemberCardSplit();
  const savedPhotoUrl =
    draft.photo && draft.photo === profile.photo ? draft.photo : undefined;
  const hasUnsavedNewPhoto =
    Boolean(draft.photo) && draft.photo !== profile.photo;
  const reposition = useMemberPhotoReposition({ photoUrl: savedPhotoUrl });
  const isSplitShown = isSplit || reposition.isEditing;
  const hasCardSwapped = useHasCardSwapped(isSplitShown);
  const { reducedMotion } = useMotionPrefs();
  const shouldFadeCard = hasCardSwapped && !reducedMotion;

  const name = `${draft.first} ${draft.last}`.trim();
  const initials =
    ((draft.first[0] ?? "") + (draft.last[0] ?? "")).toUpperCase() ||
    profile.initials;
  // The directory borrows a bio only from an `open` profile (backend
  // `toMemberCard`, ENG-438): a network or private bio sits behind the limited
  // card. Same rule here, so the preview keeps matching what strangers see.
  const borrowableBio = draft.visibility === "open" ? draft.bio : "";
  const blurb = directoryBlurb(draft.role, borrowableBio);
  const borrowedFromBio = isBlurbBorrowedFromBio(draft.role, borrowableBio);

  return (
    <div
      className={[styles.previewWrap, isSplitShown && styles.previewWrapSplit]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={styles.previewCaption}>
        {t("members:directory.preview.caption")}
      </span>
      {/* Keyed on the layout, so a swap mounts the other card, which fades in
          from transparent. */}
      <m.div
        key={isSplitShown ? "split" : "compact"}
        initial={shouldFadeCard ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={shouldFadeCard ? CARD_SWAP_FADE : { duration: 0 }}
        className={[
          card.mCard,
          isSplitShown && card.mCardSplit,
          card.mCardMe,
          card.mCardStatic,
          reposition.isEditing && styles.previewCardEditing,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <MemberCardBody
          name={name}
          slug={profile.slug}
          initials={initials}
          tint={profile.tint}
          photo={draft.photo}
          meta={draft.pronouns}
          blurb={blurb}
          tags={draft.tags.map((label) => ({ label }))}
          isMe
          isSplit={isSplitShown}
          photoFraming={reposition.framing}
          portraitSlot={
            <MemberPortraitEditor
              initials={initials}
              tint={profile.tint}
              src={draft.photo}
              framing={reposition.framing}
              isEditing={reposition.isEditing}
              isLocked={reposition.isSaving}
              onFramingChange={reposition.setFraming}
              onCancel={reposition.cancel}
            />
          }
        />
      </m.div>
      <MemberPhotoRepositionControls
        isRepositionAvailable={reposition.isRepositionAvailable}
        hasUnsavedNewPhoto={hasUnsavedNewPhoto}
        isEditing={reposition.isEditing}
        isDirty={reposition.isDirty}
        isSaving={reposition.isSaving}
        error={reposition.error}
        framing={reposition.framing}
        onFramingChange={reposition.setFraming}
        onStart={reposition.startEditing}
        onSave={reposition.save}
        onCancel={reposition.cancel}
      />
      {borrowedFromBio && (
        <p className={styles.previewNote}>
          {t("members:directory.preview.borrowedNote")}
        </p>
      )}
    </div>
  );
}
