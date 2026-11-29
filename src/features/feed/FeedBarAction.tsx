import type { ReactNode, Ref } from "react";
import { Button } from "../../shared/components/ui";
import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { useFormat } from "../../shared/i18n/format";
import { Translation } from "../../shared/i18n/Translation";
import styles from "./FeedCard.module.css";

/**
 * One quiet icon + label action in a card's action bar (`FeedActions`
 * variant "bar"): the post's reaction and reply, the thread's like.
 *
 * `label` is the accessible name and always the full one, because the bar
 * hides the visible words on a narrow card and keeps only the icon and the
 * count. It starts with the visible words (WCAG 2.5.3) and stays the same
 * when a toggle flips: `aria-pressed` carries the state. `isReaction` marks
 * the action whose words go first.
 */
export function FeedBarActionButton({
  icon,
  label,
  onClick,
  isPressed,
  isExpanded,
  isReaction = false,
  buttonRef,
  children,
}: {
  icon: ReactNode;
  label: string;
  /** For a caller that moves focus back here (the reply composer's Cancel). */
  buttonRef?: Ref<HTMLButtonElement>;
  onClick: () => void;
  /** Set for a toggle (the reaction): renders `aria-pressed`. */
  isPressed?: boolean;
  /** Set for a disclosure (the reply composer): renders `aria-expanded`. */
  isExpanded?: boolean;
  isReaction?: boolean;
  children?: ReactNode;
}) {
  return (
    <Button
      variant="quiet"
      size="sm"
      className={[styles.barAction, isReaction && styles.barActionReaction]
        .filter(Boolean)
        .join(" ")}
      ref={buttonRef}
      aria-label={label}
      aria-pressed={isPressed}
      aria-expanded={isExpanded}
      onClick={onClick}
    >
      {icon}
      {children}
    </Button>
  );
}

/**
 * A bar action's "words · count" label from a catalog key whose words sit in
 * a `<words>` run, e.g. `"<words>Reply · </words>{count}"`. The count rolls
 * when it changes; the words are the part a narrow bar hides.
 */
export function FeedBarCount({
  i18nKey,
  count,
}: {
  i18nKey: string;
  count: number;
}) {
  const fmt = useFormat();
  return (
    // One span, so the button's flex gap never splits the label.
    <span>
      <Translation
        i18nKey={i18nKey}
        values={{ count }}
        components={{ words: <span className={styles.barWords} /> }}
        slots={{
          count: (
            <RollingNumber value={fmt.number(count)} numericValue={count} />
          ),
        }}
      />
    </span>
  );
}

/** A bar action's label words with no count, hidden with the other words on
 *  a narrow bar (the reaction's "Count me in" before anyone has reacted). */
export function FeedBarWords({ children }: { children: ReactNode }) {
  return <span className={styles.barWords}>{children}</span>;
}
