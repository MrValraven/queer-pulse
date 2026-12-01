import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { FiEdit2 } from "react-icons/fi";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import {
  useLandingEdit,
  type LandingTextEditorProps,
} from "../../homepage/landingEdit/landingEditContext";
import { InlineFold, InlineTextarea } from "./LandingInlineTextarea";
import {
  isSingleLineField,
  slotNameOf,
  textEditAriaLabel,
  textFieldErrorCopy,
  textFieldMaxLength,
  textPlaceholderKey,
} from "./landingEditLabels";
import { useLandingEditorState } from "./landingEditorState";
import { readTypeStyle } from "./useAutoGrowTextarea";
import styles from "./LandingTextEditor.module.css";

/** Below this line width (layout px, preview scale aside) the floating counter
 *  would sit on what follows the line, so it joins the flow under the field. */
const COUNTER_FLOAT_MIN_WIDTH = 420;

/**
 * One homepage line in edit mode. At rest it is a button that wears the
 * line's own type (a calm dashed outline and a pencil on hover and focus);
 * click or Enter swaps in a textarea in the same type. Escape cancels; blur,
 * Ctrl or Cmd and Enter (or Enter on a one-line field) keeps the change in
 * the draft. Draft errors and the subtitle reset fold in under the line.
 */
export function LandingTextEditor({
  featureId,
  field,
  children,
}: LandingTextEditorProps) {
  const { t } = useTranslation();
  const { section, draft, featuresById } = useLandingEditorState();
  const landingEdit = useLandingEdit();
  const displayRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const placeholderRef = useRef<HTMLSpanElement>(null);
  const shouldRefocusRef = useRef(false);
  const contentId = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const [session, setSession] = useState<{
    initialValue: string;
    typeStyle: CSSProperties;
    isNarrow: boolean;
  } | null>(null);
  const isEditing = session !== null;
  const feature = featuresById.get(featureId);
  const value = draft.textValue(featureId, field);
  const isEmpty = value.trim() === "";
  const aria = textEditAriaLabel(section, field, slotNameOf(feature));
  const ariaLabel = t(aria.key, aria.values);
  const isSingleLine = isSingleLineField(section, field);
  const fieldErrors = (draft.errorsByFeatureId[featureId] ?? []).filter(
    (error) => error.field === field,
  );
  const errorLines = fieldErrors
    .map((error) => textFieldErrorCopy(section, error))
    .filter((line) => line !== null);
  const isSubtitleResetShown =
    field === "subtitle" &&
    Boolean(feature?.memberOverrides?.subtitle) &&
    landingEdit?.activeFeatureId === featureId;

  // An empty line shows its placeholder in the type of the element that
  // would hold the text (kept measurable but unseen), muted by its class.
  useLayoutEffect(() => {
    const placeholder = placeholderRef.current;
    const source = measureRef.current?.firstElementChild;
    if (!isEmpty || !placeholder || !source) return;
    Object.assign(placeholder.style, readTypeStyle(source), { color: "" });
  });

  useEffect(() => {
    if (isEditing || !shouldRefocusRef.current) return;
    shouldRefocusRef.current = false;
    displayRef.current?.focus({ preventScroll: true });
  }, [isEditing]);

  function startEditing() {
    landingEdit?.selectFeature(featureId);
    const content = contentRef.current;
    // An empty line reads the element that would hold its text.
    const source =
      (isEmpty ? measureRef.current : content)?.firstElementChild ?? content;
    setSession({
      initialValue: value,
      typeStyle: source ? readTypeStyle(source) : {},
      isNarrow: (rootRef.current?.offsetWidth ?? 0) < COUNTER_FLOAT_MIN_WIDTH,
    });
  }

  function finishEditing(nextValue: string | null, shouldRefocus: boolean) {
    if (nextValue !== null && nextValue !== value) {
      draft.setText(featureId, field, nextValue);
    }
    shouldRefocusRef.current = shouldRefocus;
    setSession(null);
  }

  function resetSubtitle() {
    draft.useProfileSubtitle(featureId);
    displayRef.current?.focus({ preventScroll: true });
  }

  return (
    <span ref={rootRef} className={styles.root}>
      {session ? (
        <InlineTextarea
          initialValue={session.initialValue}
          typeStyle={session.typeStyle}
          isCounterInFlow={session.isNarrow}
          ariaLabel={ariaLabel}
          maxLength={textFieldMaxLength(section, field)}
          isSingleLine={isSingleLine}
          onFinish={finishEditing}
        />
      ) : (
        <button
          ref={displayRef}
          type="button"
          className={styles.display}
          aria-label={ariaLabel}
          aria-describedby={contentId}
          // The save bar finds a field that blocks saving through these.
          data-landing-feature-id={featureId}
          data-landing-field={field}
          data-landing-field-invalid={fieldErrors.length > 0 ? "" : undefined}
          onClick={startEditing}
        >
          <span ref={contentRef} id={contentId} className={styles.content}>
            {isEmpty ? (
              <>
                <span
                  ref={measureRef}
                  className={styles.measure}
                  aria-hidden="true"
                >
                  {children}
                </span>
                <span ref={placeholderRef} className={styles.placeholder}>
                  {t(textPlaceholderKey(section, field))}
                </span>
              </>
            ) : (
              children
            )}
          </span>
          <span
            className={cx(styles.pencil, isSingleLine && styles.pencilInline)}
            aria-hidden="true"
          >
            <FiEdit2 />
          </span>
        </button>
      )}
      <InlineFold isOpen={!isEditing && errorLines.length > 0}>
        <span className={styles.error} role="alert">
          {errorLines.map((line) => (
            <span key={line.key} className={styles.errorLine}>
              {t(line.key, line.values)}
            </span>
          ))}
        </span>
      </InlineFold>
      <InlineFold isOpen={!isEditing && isSubtitleResetShown}>
        <button
          type="button"
          className={styles.textAction}
          onClick={resetSubtitle}
        >
          {t("admin:landing.inline.useProfileSubtitle")}
        </button>
      </InlineFold>
    </span>
  );
}
