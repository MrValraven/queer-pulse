import { useRef, type PointerEvent, type RefObject } from "react";
import {
  FiCheck,
  FiEyeOff,
  FiImage,
  FiMove,
  FiRefreshCcw,
  FiUser,
} from "react-icons/fi";
import { Button } from "../../../shared/components/ui";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import { DirectoryGalleryZoomStrip } from "../../marketing/DirectoryGalleryZoomStrip";
import { ToolbarFold } from "./LandingToolbarFold";
import styles from "./LandingPortraitEditor.module.css";

export interface LandingPortraitToolbarProps {
  name: string;
  /** Only the active slot's tools show and take input. */
  isActiveSlot: boolean;
  /** A landing photo shows in the frame (stored or waiting in the draft). */
  hasPhoto: boolean;
  /** The photo on screen is the one a framing would apply to. */
  canReposition: boolean;
  /** The member has a profile photo the homepage can switch back to. */
  hasProfilePhoto: boolean;
  isPhotoHidden: boolean;
  /** The homepage photo is a staff upload, stored or waiting in the draft. */
  hasStaffPhoto: boolean;
  isRepositioning: boolean;
  /** The framing on screen, shared with the frame. */
  framing: PhotoFraming;
  /** The slot carries a framing of its own. */
  isFramed: boolean;
  repositionButtonRef: RefObject<HTMLButtonElement | null>;
  onFramingChange: (framing: PhotoFraming) => void;
  onToggleReposition: () => void;
  onResetFraming: () => void;
  onReplace: () => void;
  /** Sends `photo: null`; the server copies the profile photo in. */
  onUseProfilePhoto: () => void;
}

/** The frame captures the pointer for a drag; a press on the toolbar stops
 *  here, so the frame never takes a button's click away. */
function keepPointerInToolbar(event: PointerEvent<HTMLDivElement>) {
  event.stopPropagation();
}

/**
 * The photo tools over a member's homepage portrait. On the active slot they
 * fade in on hover and when a tool has focus, and stay pinned while
 * repositioning, with the zoom slider under the buttons; any other slot's
 * tools stay hidden and inert. A member who hid their photo gets a note in
 * their place, with "Remove uploaded photo" when a staff upload is stored.
 */
export function LandingPortraitToolbar({
  name,
  isActiveSlot,
  hasPhoto,
  canReposition,
  hasProfilePhoto,
  isPhotoHidden,
  hasStaffPhoto,
  isRepositioning,
  framing,
  isFramed,
  repositionButtonRef,
  onFramingChange,
  onToggleReposition,
  onResetFraming,
  onReplace,
  onUseProfilePhoto,
}: LandingPortraitToolbarProps) {
  const { t } = useTranslation();
  const replaceButtonRef = useRef<HTMLButtonElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const groupProps = {
    role: "group",
    "aria-label": t("admin:landing.portrait.toolbarAria", { name }),
    inert: !isActiveSlot,
    onPointerDown: keepPointerInToolbar,
  };

  if (isPhotoHidden) {
    return (
      <div
        {...groupProps}
        className={cx(
          styles.toolbar,
          isActiveSlot && styles.toolbarActive,
          isActiveSlot && styles.toolbarPinned,
        )}
      >
        <p ref={noteRef} className={styles.note} tabIndex={-1}>
          <FiEyeOff className={styles.noteIcon} aria-hidden="true" />
          {t("admin:landing.portrait.hiddenNote", { name })}
        </p>
        <ToolbarFold isShown={hasStaffPhoto}>
          <span className={styles.actions}>
            <Button
              variant="quiet"
              size="sm"
              onClick={() => {
                onUseProfilePhoto();
                // The button folds away, so focus lands on the note it leaves.
                noteRef.current?.focus({ preventScroll: true });
              }}
            >
              {t("admin:landing.portrait.removeUploadedPhoto")}
            </Button>
          </span>
        </ToolbarFold>
      </div>
    );
  }

  // A tool that folds away hands focus to a neighbour that stays.
  function resetFraming() {
    onResetFraming();
    repositionButtonRef.current?.focus({ preventScroll: true });
  }
  function switchToProfilePhoto() {
    onUseProfilePhoto();
    replaceButtonRef.current?.focus({ preventScroll: true });
  }
  const isProfilePhotoOffered = hasStaffPhoto || (!hasPhoto && hasProfilePhoto);

  return (
    <div
      {...groupProps}
      className={cx(
        styles.toolbar,
        isActiveSlot && styles.toolbarActive,
        isActiveSlot && isRepositioning && styles.toolbarPinned,
      )}
    >
      <div className={styles.actions}>
        <ToolbarFold isShown={canReposition}>
          <Button
            ref={repositionButtonRef}
            variant={isRepositioning ? "primary" : "quiet"}
            size="sm"
            onClick={onToggleReposition}
          >
            {isRepositioning ? (
              <FiCheck aria-hidden="true" />
            ) : (
              <FiMove aria-hidden="true" />
            )}
            {isRepositioning
              ? t("admin:landing.portrait.keepFraming")
              : t("admin:landing.portrait.reposition")}
          </Button>
        </ToolbarFold>
        <ToolbarFold isShown={canReposition && isFramed}>
          <Button variant="quiet" size="sm" onClick={resetFraming}>
            <FiRefreshCcw aria-hidden="true" />
            {t("admin:landing.portrait.resetFraming")}
          </Button>
        </ToolbarFold>
        <ToolbarFold isShown={!isRepositioning}>
          <Button
            ref={replaceButtonRef}
            variant="quiet"
            size="sm"
            onClick={onReplace}
          >
            <FiImage aria-hidden="true" />
            {hasPhoto
              ? t("admin:landing.portrait.replace")
              : t("admin:landing.portrait.add")}
          </Button>
        </ToolbarFold>
        <ToolbarFold isShown={!isRepositioning && isProfilePhotoOffered}>
          <Button variant="quiet" size="sm" onClick={switchToProfilePhoto}>
            <FiUser aria-hidden="true" />
            {hasProfilePhoto
              ? t("admin:landing.portrait.useProfile")
              : t("admin:landing.portrait.removeUploadedPhoto")}
          </Button>
        </ToolbarFold>
      </div>
      <DirectoryGalleryZoomStrip
        isVisible={isRepositioning}
        isLocked={false}
        index={0}
        framing={framing}
        onFramingChange={onFramingChange}
        className={styles.zoomStrip}
        ariaLabel={t("admin:landing.portrait.zoomLabel", { name })}
        valueText={t("admin:landing.portrait.zoomValue", {
          percent: Math.round(framing.zoom * 100),
        })}
      />
    </div>
  );
}
