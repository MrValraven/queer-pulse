import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { Collapse } from "./Collapse";
import styles from "./FormField.module.css";

interface FormFieldProps {
  /** Visible field label. Omit for fields that supply their own labelling. */
  label?: ReactNode;
  /** Marks the field required: adds a coral `*` and sets `aria-required` on the control. */
  required?: boolean;
  /** Helper text shown below the control; also becomes the control's description. */
  helper?: ReactNode;
  /** Error message — shown in coral and sets `aria-invalid` on the control. */
  error?: ReactNode;
  /**
   * Success message — shown in jade (e.g. "Username available"). Announced
   * politely, so keep it to real text: a live region has nothing to read out of
   * an icon-only node.
   */
  ok?: ReactNode;
  /** Optional trailing label content, e.g. a live character count. */
  labelAside?: ReactNode;
  className?: string;
  /** Optional id on the field wrapper — e.g. a scroll/anchor target. */
  id?: string;
  /**
   * Optional id on the helper text. For a field holding more than one control
   * (which this component leaves unwired): each control names this id in its
   * own `aria-describedby`, so the helper is announced with every one.
   */
  helperId?: string;
  /** The control: an `<input>`, `<textarea>`, `<select>`, or custom node. */
  children: ReactNode;
}

/** The accessibility props this component injects into a native control. */
type ControlProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false";
  "aria-required"?: boolean | "true" | "false";
};

/**
 * The child we can safely wire up: a single element rendering either a host
 * (native) element (`typeof type === "string"`) or a custom control that has
 * opted in by declaring a truthy static `formFieldControl` — its contract being
 * that it forwards the injected `id`/`aria-*` onto its own focusable control
 * (as `Select` does, onto its trigger button).
 *
 * Any other custom component is deliberately excluded. Nothing guarantees it
 * spreads unknown props onto its control — most in this repo don't — so
 * injecting would either vanish silently or, worse, land `aria-invalid` on a
 * wrapper `<div>`, and the `<label htmlFor>` would point at an id that never
 * reaches the DOM. Multi-child and text children are excluded for the same
 * reason. Those cases degrade to exactly the old markup (label without
 * `htmlFor`); the caller stays responsible for labelling, as `ChipSelect`'s
 * `label`/`labelledBy` props do.
 */
function wireableControl(
  children: ReactNode,
): ReactElement<ControlProps> | null {
  if (Children.count(children) !== 1 || !isValidElement(children)) return null;
  const only = children as ReactElement<ControlProps>;
  if (typeof only.type === "string") return only;
  const optedIn =
    typeof only.type === "function" &&
    (only.type as { formFieldControl?: boolean }).formFieldControl === true;
  return optedIn ? only : null;
}

/**
 * Native elements a `<label htmlFor>` may point at. Any other host element
 * (a `<div>` wrapping chips, say) keeps its `id` and `aria-*` wiring while the
 * label leaves off `htmlFor`, since browsers flag a `for` aimed at it.
 */
const LABELABLE_NATIVE_TAGS = new Set(
  "input select textarea button meter output progress".split(" "),
);

function isLabelableControl(control: ReactElement<ControlProps>): boolean {
  if (typeof control.type !== "string") return true;
  return LABELABLE_NATIVE_TAGS.has(control.type);
}

/**
 * Label + control + helper/error scaffold. The control is passed as a child so
 * any native element works; styling is applied via the descendant selectors in
 * the CSS module, so callers don't add a className to the input itself.
 *
 * When that child is a native control, this component owns its accessibility
 * wiring — `id` + `htmlFor`, `aria-describedby` for the helper/error/success
 * text, `aria-invalid`, `aria-required` — so no call site has to repeat it. A
 * caller that passes its own `id` keeps it; the label follows the caller's id
 * rather than clobbering it.
 */
export function FormField({
  label,
  required = false,
  helper,
  error,
  ok,
  labelAside,
  className,
  id,
  helperId: helperIdProp,
  children,
}: FormFieldProps) {
  const uid = useId();
  const controlId = `${uid}-control`;
  const helperId = helperIdProp ?? `${uid}-helper`;
  const errorId = `${uid}-error`;
  const okId = `${uid}-ok`;

  // The error folds away over a few frames after the prop clears, so the last
  // message is kept and shown until the fold ends. Updating state during render
  // is React's pattern for deriving from a previous prop; the retry renders
  // with the same props, so the comparison settles after one pass.
  const [lastError, setLastError] = useState<ReactNode>(error);
  if (error && error !== lastError) setLastError(error);
  const hasError = Boolean(error);

  const control = wireableControl(children);
  // An error takes the status slot over a success message, so the same flag
  // drives both the description below and the render: an id in
  // `aria-describedby` must always point at an element that is on the page.
  const isShowingOk = !error && Boolean(ok);
  // The helper stays visible alongside an error rather than being replaced by
  // it: the hint is what tells you how to fix the thing that just failed.
  const describedBy =
    [
      control?.props["aria-describedby"],
      helper ? helperId : null,
      error ? errorId : null,
      isShowingOk ? okId : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const wiredControl = control
    ? cloneElement(control, {
        id: control.props.id ?? controlId,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : control.props["aria-invalid"],
        "aria-required": required ? true : control.props["aria-required"],
      })
    : children;

  const labelFor =
    control && isLabelableControl(control)
      ? (control.props.id ?? controlId)
      : undefined;

  return (
    <div
      id={id}
      className={[styles.field, className].filter(Boolean).join(" ")}
    >
      {label && (
        <label className={styles.label} htmlFor={labelFor}>
          <span>
            {label}
            {required && (
              <>
                {" "}
                <span className={styles.req} aria-hidden>
                  *
                </span>
              </>
            )}
          </span>
          {labelAside && <span className={styles.charCount}>{labelAside}</span>}
        </label>
      )}
      <div className={styles.wrap}>{wiredControl}</div>
      {helper && (
        <span className={styles.helper} id={helperId}>
          {helper}
        </span>
      )}
      {/* The id and alert role follow the live prop only, so a message on its
          way out is never named by `aria-describedby` or announced again. */}
      <Collapse isOpen={hasError} className={styles.errorCollapse}>
        <span
          className={styles.error}
          id={hasError ? errorId : undefined}
          role={hasError ? "alert" : undefined}
        >
          {error || lastError}
        </span>
      </Collapse>
      {/* Polite, so a confirmation never cuts across what the user is typing. */}
      {isShowingOk && (
        <span className={styles.ok} id={okId} role="status" aria-live="polite">
          {ok}
        </span>
      )}
    </div>
  );
}
