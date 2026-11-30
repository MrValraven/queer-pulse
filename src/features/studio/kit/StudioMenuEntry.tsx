import { useCallback, useId, type ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Button } from "../../../shared/components/ui/Button";
import type { StudioMenuAction, StudioMenuSubmenu } from "./studioMenuTypes";
import type { StudioSubmenuState } from "./useStudioSubmenu";
import styles from "./StudioMenu.module.css";

/** Called with the chosen item, and whether it is a link (a link moves
 *  focus itself, so the menu hands none back). */
export type StudioMenuChoose = (
  item: StudioMenuAction,
  isLink: boolean,
) => void;

function EntryContent({
  icon,
  label,
  reason,
  reasonId,
  trailing,
}: {
  icon?: ReactNode;
  label: string;
  reason?: string;
  reasonId?: string;
  trailing?: ReactNode;
}) {
  return (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        {/* The reason is the item's description (aria-describedby), kept
            out of its name so the item is still called by its label. */}
        {reason && (
          <span id={reasonId} className={styles.reason} aria-hidden="true">
            {reason}
          </span>
        )}
      </span>
      {trailing}
    </>
  );
}

export function StudioMenuEntry({
  item,
  onChoose,
}: {
  item: StudioMenuAction;
  onChoose: StudioMenuChoose;
}) {
  const reasonId = useId();
  const reason = item.isDisabled ? item.disabledReason : undefined;
  const className = [styles.item, item.tone === "danger" && styles.itemDanger]
    .filter(Boolean)
    .join(" ");
  const content = (
    <EntryContent
      icon={item.icon}
      label={item.label}
      reason={reason}
      reasonId={reasonId}
    />
  );
  const shared = {
    role: "menuitem",
    tabIndex: -1,
    variant: "quiet",
    className,
    "aria-disabled": item.isDisabled || undefined,
    "aria-describedby": reason ? reasonId : undefined,
    "data-label": item.label,
  } as const;
  if (item.href && !item.isDisabled)
    return (
      <Button
        {...shared}
        to={item.href}
        replace={item.replace}
        onClick={() => onChoose(item, true)}
      >
        {content}
      </Button>
    );
  return (
    <Button
      {...shared}
      onClick={() => {
        if (!item.isDisabled) onChoose(item, false);
      }}
    >
      {content}
    </Button>
  );
}

/** The row that opens a submenu (APG menu button inside a menu): it says
 *  it has a popup and whether it is open, and a chevron points the way. */
export function StudioSubmenuEntry({
  item,
  submenu,
  flyoutId,
}: {
  item: StudioMenuSubmenu;
  submenu: StudioSubmenuState;
  flyoutId: string;
}) {
  const isOpen = submenu.openId === item.id;
  const isFlyoutOpen = isOpen && submenu.mode === "flyout";
  const handlers = submenu.rowProps(item.id);
  // Stable, so the row registers once as it mounts and once as it leaves.
  const { registerRow } = submenu;
  const itemId = item.id;
  const rowRef = useCallback(
    (node: HTMLElement | null) => registerRow(itemId, node),
    [registerRow, itemId],
  );
  return (
    <Button
      ref={rowRef}
      role="menuitem"
      tabIndex={-1}
      variant="quiet"
      className={styles.item}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      aria-controls={isFlyoutOpen ? flyoutId : undefined}
      data-label={item.label}
      // Tinted while its flyout shows, so the two read as one.
      data-flyout-open={isFlyoutOpen || undefined}
      {...handlers}
    >
      <EntryContent
        icon={item.icon}
        label={item.label}
        trailing={
          <span className={styles.chevron} aria-hidden="true">
            <FiChevronRight />
          </span>
        }
      />
    </Button>
  );
}

/** The drill-down's way back to the parent list: a real menu item, first
 *  in the swapped list. It shows where the member is (the submenu's name
 *  after a back chevron), and its name (`accessibleLabel`, "Back, Share")
 *  is what it does followed by that visible text. */
export function StudioMenuBackEntry({
  label,
  accessibleLabel,
  onBack,
}: {
  label: string;
  accessibleLabel: string;
  onBack: () => void;
}) {
  return (
    <Button
      role="menuitem"
      tabIndex={-1}
      variant="quiet"
      className={`${styles.item} ${styles.itemBack}`}
      aria-label={accessibleLabel}
      data-label={accessibleLabel}
      onClick={onBack}
    >
      <EntryContent
        icon={<FiChevronLeft className={styles.backIcon} />}
        label={label}
      />
    </Button>
  );
}
