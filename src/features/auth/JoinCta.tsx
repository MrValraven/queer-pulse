import { FiArrowRight } from "react-icons/fi";
import { routes } from "../../app/routeMap";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  requestInvitePath,
  type JoinRequestSource,
} from "./api/joinRequestSource";
import { joinCtaLabelKey, type JoinCtaLabelKey } from "./joinCtaLabels.data";
import styles from "./JoinCta.module.css";

export interface JoinCtaProps {
  /** Where the visitor is; tags the link and picks the label. Absent links to the bare request page. */
  source?: JoinRequestSource;
  /** Per-call override of the source's label. */
  labelKey?: JoinCtaLabelKey;
  /** Interpolation values for the label, e.g. `{ name }`. */
  labelValues?: Record<string, string>;
  /** Shows the one-line "what happens next" under the button. */
  hasNextStepLine?: boolean;
  /** Adds a trailing arrow icon. */
  hasArrow?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
  replace?: boolean;
  onClick?: () => void;
  /** Class for the wrapper div; only rendered with `hasNextStepLine`. */
  wrapperClassName?: string;
}

/**
 * The guest "Ask to join" button. Callers keep their own member branching; this
 * renders the guest action only, with a label that names what the visitor
 * unlocks.
 */
export function JoinCta({
  source,
  labelKey,
  labelValues,
  hasNextStepLine = false,
  hasArrow = false,
  size,
  variant,
  className,
  replace,
  onClick,
  wrapperClassName,
}: JoinCtaProps) {
  const { t } = useTranslation();
  const resolvedLabelKey = labelKey ?? joinCtaLabelKey(source);
  const target =
    source === undefined ? routes.requestInvite : requestInvitePath(source);
  const button = (
    <Button
      to={target}
      size={size}
      variant={variant}
      className={
        className === undefined ? styles.cta : `${styles.cta} ${className}`
      }
      replace={replace}
      onClick={onClick}
    >
      {t(resolvedLabelKey, labelValues)}
      {hasArrow ? <FiArrowRight aria-hidden /> : null}
    </Button>
  );
  if (!hasNextStepLine) return button;
  return (
    <div
      className={
        wrapperClassName === undefined
          ? styles.wrapper
          : `${styles.wrapper} ${wrapperClassName}`
      }
    >
      {button}
      <p className={styles.nextStep}>{t("common:joinCta.nextStep")}</p>
    </div>
  );
}
