import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { Button, type ButtonVariant } from "../../../shared/components/ui";
import { moveMenuFocus } from "../../messages/share/shareMenuFocus";
import { LandingPopover } from "./LandingPopover";
import { LandingMenuItemRow, type LandingMenuItem } from "./LandingMenuItemRow";

export type { LandingMenuItem };

export interface LandingMenuProps {
  triggerLabel: ReactNode;
  triggerAriaLabel?: string;
  triggerIcon?: IconType;
  triggerVariant?: ButtonVariant;
  items: LandingMenuItem[];
}

/**
 * A menu button for the landing editor: row overflow and the live links.
 * The first item takes focus on open, arrows, Home and End rove, Escape and
 * Tab hand focus back to the trigger. External items say they open a new tab.
 */
export function LandingMenu({
  triggerLabel,
  triggerAriaLabel,
  triggerIcon: TriggerIcon,
  triggerVariant = "quiet",
  items,
}: LandingMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const triggerId = useId();

  const closeToTrigger = () => {
    triggerRef.current?.focus();
    setIsOpen(false);
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Space activates a button item natively; a link item needs a nudge.
    if (event.key === " " && event.target instanceof HTMLAnchorElement) {
      event.preventDefault();
      event.target.click();
      return;
    }
    // Tab is left alone: focus goes to the trigger first, so the native Tab
    // carries on in page order from there and skips the end of `<body>`.
    if (event.key === "Tab") {
      closeToTrigger();
      return;
    }
    if (moveMenuFocus(event.currentTarget, event.key)) event.preventDefault();
  };

  return (
    <>
      <Button
        ref={triggerRef}
        id={triggerId}
        type="button"
        variant={triggerVariant}
        size="sm"
        aria-label={triggerAriaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        {TriggerIcon && <TriggerIcon aria-hidden />}
        {triggerLabel}
      </Button>
      <LandingPopover
        anchorRef={triggerRef}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        labelledBy={triggerId}
        role="menu"
        width={248}
        onKeyDown={onMenuKeyDown}
      >
        {items.map((item, itemIndex) => (
          <LandingMenuItemRow
            key={item.id}
            item={item}
            // The first item is the tab stop, the rest are reached by arrows.
            tabIndex={itemIndex === 0 ? 0 : -1}
            onPicked={() => {
              closeToTrigger();
              item.onSelect?.();
            }}
          />
        ))}
      </LandingPopover>
    </>
  );
}
