import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence } from "motion/react";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import {
  useLandingEdit,
  type LandingPortraitEditorProps,
} from "../../homepage/landingEdit/landingEditContext";
import { portraitFramingForSave } from "../../members/memberPhotoFraming";
import type { LandingMemberOverridesVM } from "../api/landingFeatures.adapters";
import { LandingPortraitToolbar } from "./LandingPortraitToolbar";
import { LandingReplacePhotoDialog } from "./LandingReplacePhotoDialog";
import { slotNameOf } from "./landingEditLabels";
import { useLandingEditorState } from "./landingEditorState";
import { useLandingPortraitGestures } from "./useLandingPortraitGestures";
import styles from "./LandingPortraitEditor.module.css";

interface MemberPortraitFrameProps extends LandingPortraitEditorProps {
  name: string;
  overrides: LandingMemberOverridesVM;
}

/**
 * A member's homepage portrait in edit mode: the portrait as the homepage
 * draws it, inside a frame the admin drags, pinches and nudges in reposition
 * mode, with the photo toolbar on top. Only the active slot's tools take
 * input. Every change goes to the draft, so the preview reframes live; the
 * member's own profile is never touched.
 */
function MemberPortraitFrame({
  featureId,
  name,
  overrides,
  children,
}: MemberPortraitFrameProps) {
  const { t } = useTranslation();
  const { draft } = useLandingEditorState();
  const landingEdit = useLandingEdit();
  const isActiveSlot = landingEdit?.activeFeatureId === featureId;
  const [isRepositionRequested, setIsRepositionRequested] = useState(false);
  // Captured on open, so the title holds while the dialog plays its exit.
  const [replaceDialog, setReplaceDialog] = useState<{
    isAdding: boolean;
  } | null>(null);
  const repositionButtonRef = useRef<HTMLButtonElement>(null);
  // A slot that stops being the active one leaves reposition mode for good.
  if (!isActiveSlot && isRepositionRequested) setIsRepositionRequested(false);
  const currentPhotoUrl = overrides.isProfilePhotoHidden
    ? null
    : (overrides.landingPhotoUrl ?? overrides.profileAvatarUrl);
  const hasPhoto = currentPhotoUrl !== null;
  // A stored landing photo held back (the member is not eligible right now)
  // leaves the profile photo on screen; framing it would land on the other.
  const canReposition =
    hasPhoto &&
    !(overrides.hasLandingPhoto && overrides.landingPhotoUrl === null);
  const isRepositioning =
    isRepositionRequested && canReposition && isActiveSlot;
  const commitFraming = (next: PhotoFraming) =>
    draft.setFraming(featureId, portraitFramingForSave(next));
  const {
    framing,
    measure,
    frameRef,
    imageRef,
    isDragging,
    pointerEndHandlers,
    repositionHandlers,
  } = useLandingPortraitGestures({
    storedFraming: overrides.photoFraming,
    isRepositioning,
    onCommit: commitFraming,
  });

  function selectSlot() {
    landingEdit?.selectFeature(featureId);
  }

  function toggleReposition() {
    selectSlot();
    if (!isRepositioning && overrides.photoFraming === null) {
      measure(imageRef.current);
    }
    setIsRepositionRequested(!isRepositioning);
  }

  function resetFraming() {
    draft.setFraming(featureId, null);
    // Measured once the unframed portrait has rendered again.
    window.requestAnimationFrame(() => measure(imageRef.current));
  }

  // Escape leaves reposition mode from the frame and from the toolbar (the
  // zoom slider keeps its own keys, so this listens on the capture pass), and
  // goes no further, so the workspace never reads it as a cancel.
  function handleEscapeCapture(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !isRepositioning) return;
    event.preventDefault();
    event.stopPropagation();
    setIsRepositionRequested(false);
    repositionButtonRef.current?.focus({ preventScroll: true });
  }

  function openReplace() {
    selectSlot();
    setIsRepositionRequested(false);
    setReplaceDialog({ isAdding: !hasPhoto });
  }

  const repositionAttributes = isRepositioning
    ? {
        role: "group",
        tabIndex: 0,
        "aria-label": t("admin:landing.portrait.frameAria", { name }),
        ...repositionHandlers,
      }
    : {};

  return (
    <>
      <div
        ref={frameRef}
        className={cx(
          styles.frame,
          isRepositioning && styles.frameRepositioning,
          isRepositioning && isDragging && styles.frameDragging,
        )}
        onClickCapture={selectSlot}
        onKeyDownCapture={handleEscapeCapture}
        {...pointerEndHandlers}
        {...repositionAttributes}
      >
        {children(imageRef)}
        <LandingPortraitToolbar
          name={name}
          isActiveSlot={isActiveSlot}
          hasPhoto={hasPhoto}
          canReposition={canReposition}
          hasProfilePhoto={overrides.profileAvatarUrl !== null}
          isPhotoHidden={overrides.isProfilePhotoHidden}
          hasLandingPhoto={overrides.hasLandingPhoto}
          isRepositioning={isRepositioning}
          framing={framing}
          isFramed={overrides.photoFraming !== null}
          repositionButtonRef={repositionButtonRef}
          onFramingChange={commitFraming}
          onToggleReposition={toggleReposition}
          onResetFraming={resetFraming}
          onReplace={openReplace}
          onUseProfilePhoto={() => draft.clearPhoto(featureId)}
        />
      </div>
      {/* Beside the frame, never inside it: the dialog's keys and presses
          must not reach the frame's gesture handlers. */}
      <AnimatePresence>
        {replaceDialog !== null && (
          <LandingReplacePhotoDialog
            key="replace-photo"
            featureId={featureId}
            name={name}
            isAdding={replaceDialog.isAdding}
            currentPhotoUrl={currentPhotoUrl}
            onClose={() => setReplaceDialog(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * The portrait editor the provider hands to `EditablePortrait`. Member slots
 * with a resolved name get the frame and toolbar; any other slot renders the
 * portrait untouched, so no label is ever built around an empty name.
 */
export function LandingPortraitEditor({
  featureId,
  children,
}: LandingPortraitEditorProps) {
  const { section, featuresById } = useLandingEditorState();
  const feature = featuresById.get(featureId);
  const overrides = feature?.memberOverrides ?? null;
  const name = slotNameOf(feature);
  if (section !== "member" || overrides === null || name === null) {
    return <>{children(undefined)}</>;
  }
  return (
    <MemberPortraitFrame
      featureId={featureId}
      name={name}
      overrides={overrides}
    >
      {children}
    </MemberPortraitFrame>
  );
}
