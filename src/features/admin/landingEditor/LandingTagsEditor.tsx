import { useId, useRef, useState, type FormEvent } from "react";
import { FiPlus } from "react-icons/fi";
import { Button, FormField } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  useLandingEdit,
  type LandingTagsEditorProps,
} from "../../homepage/landingEdit/landingEditContext";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import { landingTagsProblemCopy } from "../adminLandingCopyFields.utils";
import { LandingPopover } from "./LandingPopover";
import { ToolbarFold } from "./LandingToolbarFold";
import { slotNameOf } from "./landingEditLabels";
import { useLandingEditorState } from "./landingEditorState";
import styles from "./LandingTagsEditor.module.css";

const TAGS_POPOVER_WIDTH = 320;

/** The slot's tags as the preview shows them, drafts included. */
function tagsOf(feature: LandingFeatureVM | undefined): string[] {
  const tags = feature?.copy.tags;
  return Array.isArray(tags)
    ? tags.filter((tag): tag is string => typeof tag === "string")
    : [];
}

/** Comma separated text to tags: trimmed, empty pieces dropped, and a repeat
 *  in any letter case dropped too, keeping the first spelling. */
function parseTags(text: string): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];
  for (const piece of text.split(",")) {
    const tag = piece.trim();
    const comparable = tag.toLocaleLowerCase();
    if (tag === "" || seen.has(comparable)) continue;
    seen.add(comparable);
    tags.push(tag);
  }
  return tags;
}

/** The tags the card shows (the preview may fall back to the public feed's
 *  tags), read from the row the homepage drew; the slot's copy otherwise. */
function shownTagsOf(
  row: HTMLElement | null,
  feature: LandingFeatureVM | undefined,
): string[] {
  const tagRow = row?.firstElementChild;
  const shown = tagRow
    ? Array.from(tagRow.children, (tag) => tag.textContent?.trim() ?? "")
    : [];
  const tags = shown.filter(Boolean);
  return tags.length > 0 ? tags : tagsOf(feature);
}

/**
 * The changemaker's tag row in edit mode: the tags as the homepage draws
 * them (an empty row included) and, on the active card only, a tag-sized
 * "Edit tags" chip after the last tag. It opens a small popover with one
 * comma separated field; applying keeps the tags in the draft and hands
 * focus back to the chip.
 */
export function LandingTagsEditor({
  featureId,
  children,
}: LandingTagsEditorProps) {
  const { t } = useTranslation();
  const { draft, featuresById } = useLandingEditorState();
  const landingEdit = useLandingEdit();
  const rowRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [tagsText, setTagsText] = useState("");
  const [isProblemShown, setIsProblemShown] = useState(false);
  // The card takes at most 5 tags of at most 40 characters (ENG-715); Apply
  // names the cap it breaks and keeps the popover open.
  const tagsProblem = isProblemShown
    ? landingTagsProblemCopy(parseTags(tagsText))
    : null;
  const isActiveSlot = landingEdit?.activeFeatureId === featureId;
  const name = slotNameOf(featuresById.get(featureId));
  // Without a name the visible "Edit tags" text is the label.
  const triggerLabel =
    name === null ? undefined : t("admin:landing.tags.editAria", { name });

  function toggle() {
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    landingEdit?.selectFeature(featureId);
    setTagsText(
      shownTagsOf(rowRef.current, featuresById.get(featureId)).join(", "),
    );
    setIsProblemShown(false);
    setIsOpen(true);
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const tags = parseTags(tagsText);
    if (landingTagsProblemCopy(tags)) {
      setIsProblemShown(true);
      return;
    }
    draft.setTags(featureId, tags);
    triggerRef.current?.focus({ preventScroll: true });
    setIsOpen(false);
  }

  return (
    <div ref={rowRef} className={styles.tagsRow}>
      {children}
      <ToolbarFold isShown={isActiveSlot || isOpen}>
        <button
          ref={triggerRef}
          type="button"
          className={styles.tagsTrigger}
          aria-label={triggerLabel}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={toggle}
        >
          <FiPlus aria-hidden="true" />
          {t("admin:landing.tags.editCta")}
        </button>
      </ToolbarFold>
      <LandingPopover
        anchorRef={triggerRef}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        labelledBy={headingId}
        width={TAGS_POPOVER_WIDTH}
      >
        <form className={styles.tagsForm} noValidate onSubmit={apply}>
          <p id={headingId} className={styles.tagsHeading}>
            {t("admin:landing.tags.editCta")}
          </p>
          <FormField
            helper={t("admin:landing.editor.tagsHelper")}
            error={
              tagsProblem ? t(tagsProblem.key, tagsProblem.values) : undefined
            }
          >
            <input
              type="text"
              value={tagsText}
              placeholder={t("admin:landing.editor.tagsPlaceholder")}
              autoComplete="off"
              aria-labelledby={headingId}
              onChange={(event) => setTagsText(event.target.value)}
            />
          </FormField>
          <div className={styles.tagsActions}>
            <Button type="submit" variant="primary" size="sm">
              {t("admin:landing.tags.applyCta")}
            </Button>
          </div>
        </form>
      </LandingPopover>
    </div>
  );
}
