import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type RefObject,
} from "react";
import type { AvatarTint } from "../../shared/components/ui";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useRepositionFrameGestures } from "../marketing/useRepositionFrameGestures";
import { MemberPortrait } from "./MemberPortrait";
import { resolvePortraitFraming } from "./memberPhotoFraming";
import styles from "./MemberPortraitEditor.module.css";

export interface MemberPortraitEditorProps {
  initials: string;
  tint: AvatarTint;
  src?: string;
  /** The framing on screen; null keeps the portrait's fixed placement. */
  framing: PhotoFraming | null;
  isEditing: boolean;
  /** True while a save runs: drags and keys wait. */
  isLocked: boolean;
  onFramingChange: (framing: PhotoFraming) => void;
  onCancel: () => void;
}

/**
 * The "Reposition photo" button folds away the moment edit mode starts, so
 * the frame takes focus on that switch and keyboard users land on the photo
 * to move. A frame that mounts already in edit mode takes focus too: on a
 * phone the preview swaps to the split card as editing starts, so the editor
 * mounts in that same commit and focus would otherwise fall to the page body,
 * where the next Escape would discard the whole profile edit. The focus call
 * keeps the page scroll still.
 */
function useFocusOnEditStart(
  frameRef: RefObject<HTMLDivElement | null>,
  isEditing: boolean,
) {
  const isPreviouslyEditingRef = useRef(false);
  useEffect(() => {
    const isPreviouslyEditing = isPreviouslyEditingRef.current;
    isPreviouslyEditingRef.current = isEditing;
    if (isEditing && !isPreviouslyEditing)
      frameRef.current?.focus({ preventScroll: true });
  }, [frameRef, isEditing]);
}

/**
 * The member's tall portrait on the directory card preview. It stays mounted
 * in both modes, so the `<img>` never reloads when editing starts or ends.
 * In edit mode the box turns into a focusable frame the member drags,
 * pinches, nudges with the arrow keys and zooms with plus or minus, through
 * the listing gallery's gesture hook. The zoom slider lives in the reposition
 * toolbar below the card, where it has the full width, and shares this
 * frame's framing.
 *
 * Escape cancels the framing and goes no further: the profile editor listens
 * for Escape on `window` and would otherwise discard the whole profile edit.
 */
export function MemberPortraitEditor({
  initials,
  tint,
  src,
  framing,
  isEditing,
  isLocked,
  onFramingChange,
  onCancel,
}: MemberPortraitEditorProps) {
  const { t } = useTranslation();
  const hintId = useId();
  const editFraming = resolvePortraitFraming(framing);
  const { frameRef, imageRef, isDragging, frameHandlers } =
    useRepositionFrameGestures({
      framing: editFraming,
      onFramingChange,
      isEnabled: isEditing && !isLocked && Boolean(src),
    });
  useFocusOnEditStart(frameRef, isEditing);

  function handleEscapeCapture(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    if (!isLocked) onCancel();
  }

  // Ending a pointer stays wired outside edit mode: a Cancel or Escape in the
  // middle of a drag removes the edit handlers, and the pointer capture would
  // otherwise deliver its pointerup to a frame with no listener, leaving the
  // dragging state stuck on.
  const pointerEndHandlers = {
    onPointerUp: frameHandlers.onPointerUp,
    onPointerCancel: frameHandlers.onPointerCancel,
    onLostPointerCapture: frameHandlers.onPointerCancel,
  };
  const editAttributes = isEditing
    ? {
        role: "group",
        tabIndex: 0,
        "aria-label": t("members:directory.preview.reposition.frameAria"),
        "aria-describedby": hintId,
        onKeyDownCapture: handleEscapeCapture,
        ...frameHandlers,
      }
    : {};

  return (
    /* Composite pan and zoom surface, as in DirectoryGalleryFrame: drag is
       the primary gesture and the arrow keys are its keyboard fallback. No
       ARIA widget role models a 2D pan, so the frame keeps a labelled
       role="group", and the labelled zoom range input in the toolbar is the
       standard keyboard control. */
    <div
      ref={frameRef}
      className={[
        styles.frame,
        isEditing && styles.frameEditing,
        isEditing && isDragging && styles.frameDragging,
      ]
        .filter(Boolean)
        .join(" ")}
      {...pointerEndHandlers}
      {...editAttributes}
    >
      <MemberPortrait
        initials={initials}
        tint={tint}
        src={src}
        framing={framing}
        imageRef={imageRef}
      />
      <span id={hintId} className="visuallyHidden" hidden={!isEditing}>
        {t("members:directory.preview.reposition.frameHint")}
      </span>
    </div>
  );
}
