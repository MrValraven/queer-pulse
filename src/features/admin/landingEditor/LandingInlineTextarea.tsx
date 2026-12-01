import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, m } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import { editFieldStyle, useAutoGrowTextarea } from "./useAutoGrowTextarea";
import styles from "./LandingInlineTextarea.module.css";

const FOLD_EASE = [0.22, 0.68, 0.16, 1] as const;
const FOLD_SECONDS = 0.22;

/** The shared Collapse's height and fade on a span: the editor often sits
 *  inside a `<p>`, where Collapse's `<div>` is invalid markup. */
export function InlineFold({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: ReactNode;
}) {
  const { reducedMotion } = useMotionPrefs();
  const duration = reducedMotion ? 0 : FOLD_SECONDS;
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <m.span
          key="fold"
          className={styles.fold}
          initial={{ height: 0, opacity: 0, overflow: "hidden" }}
          animate={{ height: "auto", opacity: 1, overflow: "visible" }}
          exit={{
            height: 0,
            opacity: 0,
            overflow: "hidden",
            transition: {
              duration,
              ease: FOLD_EASE,
              overflow: { duration: 0 },
            },
          }}
          transition={{
            duration,
            ease: FOLD_EASE,
            overflow: { duration: 0, delay: duration },
          }}
        >
          {children}
        </m.span>
      )}
    </AnimatePresence>
  );
}

export interface InlineTextareaProps {
  initialValue: string;
  typeStyle: CSSProperties;
  ariaLabel: string;
  maxLength: number | null;
  isSingleLine: boolean;
  /** On a narrow line the counter sits in the flow under the field, where a
   *  floating one would cover what follows. */
  isCounterInFlow: boolean;
  /** `null` cancels; a string keeps it. `shouldRefocus` hands focus back to the text. */
  onFinish: (value: string | null, shouldRefocus: boolean) => void;
}

/** The textarea that stands in for the text while it is edited, in the text's own type. */
export function InlineTextarea({
  initialValue,
  typeStyle,
  ariaLabel,
  maxLength,
  isSingleLine,
  isCounterInFlow,
  onFinish,
}: InlineTextareaProps) {
  const { t } = useTranslation();
  const [value, setValue] = useState(initialValue);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // Escape unmounts the field, and an engine that fires blur on removal would
  // otherwise keep the change Escape just dropped.
  const isFinishedRef = useRef(false);
  const hintId = useId();
  const counterId = useId();
  useAutoGrowTextarea(textareaRef, value);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea === null) return;
    textarea.focus({ preventScroll: true });
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
  }, []);

  function finish(nextValue: string | null, shouldRefocus: boolean) {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    // A one-line field keeps pasted line breaks as single spaces.
    const keptValue =
      nextValue !== null && isSingleLine
        ? nextValue.replace(/\s*[\r\n]+\s*/g, " ")
        : nextValue;
    onFinish(keptValue, shouldRefocus);
  }

  // Switching to another window blurs the field too; it stays open for the
  // admin's return, and focus comes back to it with the window.
  function handleBlur() {
    if (!document.hasFocus()) return;
    finish(value, false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Typing belongs to the field: a carousel or page shortcut never hears it.
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      finish(null, true);
      return;
    }
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    const isKeepChord = event.metaKey || event.ctrlKey;
    if (isKeepChord || (isSingleLine && !event.shiftKey)) {
      event.preventDefault();
      finish(value, true);
    }
  }

  const length = value.trim().length;
  const isOverLimit = maxLength !== null && length > maxLength;
  return (
    <>
      <textarea
        ref={textareaRef}
        className={styles.textarea}
        style={editFieldStyle(typeStyle)}
        value={value}
        rows={1}
        aria-label={ariaLabel}
        aria-describedby={cx(hintId, maxLength !== null && counterId)}
        aria-invalid={isOverLimit || undefined}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
      />
      <span id={hintId} className="visuallyHidden">
        {t("admin:landing.inline.keyboardHint")}
      </span>
      {maxLength !== null && (
        <span
          id={counterId}
          className={cx(
            styles.counter,
            isCounterInFlow && styles.counterInFlow,
            isOverLimit && styles.counterOver,
          )}
        >
          {t("admin:landing.editor.kickerCount", {
            count: length,
            max: maxLength,
          })}
        </span>
      )}
    </>
  );
}
