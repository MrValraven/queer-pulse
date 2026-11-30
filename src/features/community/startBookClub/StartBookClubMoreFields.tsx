import { useEffect, useId, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { Button, Collapse, FormField } from "../../../shared/components/ui";
import { prefersReducedMotionNow } from "../../../shared/hooks/usePrefersReducedMotion";
import { useCommunityCopy } from "../../communities/useCommunityCopy";
import { slugify } from "../../communities/startCommunity/startCommunity.data";
import { ImageUploadField } from "../../subprofiles/ImageUploadField";
import type { StartBookClubDraft } from "./startBookClub.model";
import styles from "./StartBookClub.module.css";

/** Keeps a typed web address to the characters a handle may hold, without
 *  trimming a trailing dash the member is still typing past. */
function handleFromTyping(typed: string): string {
  return typed
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+/, "");
}

/** How long the fold takes to open, in milliseconds. The scroll waits for it,
 *  so the panel has its full height when it comes into view. */
const FOLD_OPEN_SETTLE_MS = 300;

/** The optional extras behind one ghost button: a cover image and the web
 *  address. A taken address opens them, so its error is in view. */
export function StartBookClubMoreFields({
  draft,
  onChange,
  handleError,
}: {
  draft: StartBookClubDraft;
  onChange: (patch: Partial<StartBookClubDraft>) => void;
  handleError: string | null;
}) {
  const { t } = useCommunityCopy();
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(
    Boolean(draft.coverImageUrl || draft.handle),
  );
  // The cause line the member folded the panel on. A taken address holds the
  // panel open until the member folds it on purpose.
  const [foldedHandleError, setFoldedHandleError] = useState<string | null>(
    null,
  );
  const isShowing =
    isOpen || (handleError !== null && handleError !== foldedHandleError);
  const panelRef = useRef<HTMLDivElement>(null);
  const [scrollRequest, setScrollRequest] = useState(0);
  const toggleMore = () => {
    setIsOpen(!isShowing);
    setFoldedHandleError(isShowing ? handleError : null);
    // Opening the fold by hand brings it into view: on a phone it opens below
    // the screen's edge.
    if (!isShowing) setScrollRequest((count) => count + 1);
  };

  useEffect(() => {
    if (scrollRequest === 0) return;
    const scrollTimer = setTimeout(
      () => {
        const panel = panelRef.current;
        if (!panel || typeof panel.scrollIntoView !== "function") return;
        panel.scrollIntoView({
          behavior: prefersReducedMotionNow() ? "auto" : "smooth",
          block: "nearest",
        });
      },
      prefersReducedMotionNow() ? 0 : FOLD_OPEN_SETTLE_MS,
    );
    return () => clearTimeout(scrollTimer);
  }, [scrollRequest]);

  return (
    <div className={styles.more}>
      <Button
        type="button"
        variant="ghost"
        className={styles.moreToggle}
        aria-expanded={isShowing}
        aria-controls={panelId}
        onClick={toggleMore}
      >
        {t("communities:bookClub.start.more")}
        <FiChevronDown
          aria-hidden
          className={[styles.moreIcon, isShowing && styles.moreIconOpen]
            .filter(Boolean)
            .join(" ")}
        />
      </Button>
      <div id={panelId} ref={panelRef}>
        <Collapse isOpen={isShowing}>
          <div className={styles.morePanel}>
            <div className={styles.group}>
              <span className={styles.groupLabel}>
                {t("communities:bookClub.start.field.cover")}
              </span>
              <ImageUploadField
                kind="community-cover"
                value={draft.coverImageUrl}
                onChange={(coverImageUrl) => onChange({ coverImageUrl })}
                placeholder={draft.name}
                size={120}
                buttonClassName={styles.imageButton}
              />
            </div>
            <FormField
              label={t("communities:bookClub.start.field.handle")}
              helper={t("communities:bookClub.start.field.handleHint")}
              error={handleError}
            >
              <input
                type="text"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={48}
                placeholder={draft.name.trim() ? slugify(draft.name) : ""}
                value={draft.handle}
                onChange={(event) =>
                  onChange({ handle: handleFromTyping(event.target.value) })
                }
              />
            </FormField>
          </div>
        </Collapse>
      </div>
    </div>
  );
}
