import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { FiCheck, FiType } from "react-icons/fi";
import { Button, Collapse } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CinemaCaptionOption } from "./cinemaPlayer.types";
import styles from "./CinemaPlayer.module.css";

const MENU_ITEM_SELECTOR = '[role="menuitemradio"]';

/** Moves focus between the menu's items for the arrow, Home and End keys. */
function focusSiblingItem(list: HTMLElement | null, key: string): boolean {
  const items = Array.from(
    list?.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR) ?? [],
  );
  if (items.length === 0) return false;
  const currentIndex = items.findIndex(
    (item) => item === document.activeElement,
  );
  let nextIndex: number | null = null;
  if (key === "ArrowDown") nextIndex = (currentIndex + 1) % items.length;
  if (key === "ArrowUp")
    nextIndex = (currentIndex - 1 + items.length) % items.length;
  if (key === "Home") nextIndex = 0;
  if (key === "End") nextIndex = items.length - 1;
  if (nextIndex === null) return false;
  items[nextIndex]?.focus();
  return true;
}

/**
 * The caption picker: "Captions off" plus each track the stream can switch
 * to. It renders nothing when no track matches, so a film without playable
 * captions shows no dead control. Escape, Tab or a click outside closes it.
 */
export function CinemaPlayerCaptionMenu({
  options,
  activeTrackId,
  onSelect,
}: {
  options: CinemaCaptionOption[];
  activeTrackId: string | null;
  onSelect: (trackId: string | null) => void;
}) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    // The checked item, or the first one when the active track is not listed,
    // so Escape and the arrow keys always reach the menu.
    const itemToFocus =
      listRef.current?.querySelector<HTMLElement>(
        `${MENU_ITEM_SELECTOR}[aria-checked="true"]`,
      ) ?? listRef.current?.querySelector<HTMLElement>(MENU_ITEM_SELECTOR);
    itemToFocus?.focus();
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        wrapperRef.current?.contains(event.target)
      )
        return;
      setIsOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  if (options.length === 0) return null;

  const closeAndReturnFocus = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleListKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeAndReturnFocus();
      return;
    }
    if (event.key === "Tab") {
      setIsOpen(false);
      return;
    }
    if (focusSiblingItem(listRef.current, event.key)) event.preventDefault();
  };

  const entries = [
    { trackId: null, label: t("cinema:player.captions.off") },
    ...options.map((option) => ({
      trackId: option.trackId,
      label: option.isClosedCaptions
        ? t("cinema:player.captions.closedCaptions", { label: option.label })
        : option.label,
    })),
  ];

  return (
    <div className={styles.captions} ref={wrapperRef}>
      <Button
        ref={buttonRef}
        variant="ghost-dark"
        size="sm"
        className={styles.captionsButton}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <FiType aria-hidden="true" />
        {t("cinema:player.captions.button")}
      </Button>
      <Collapse isOpen={isOpen} className={styles.captionsMenu}>
        <div
          ref={listRef}
          id={menuId}
          role="menu"
          tabIndex={-1}
          aria-label={t("cinema:player.captions.button")}
          className={styles.captionsList}
          onKeyDown={handleListKeyDown}
        >
          {entries.map((entry) => {
            const isChecked = entry.trackId === activeTrackId;
            return (
              <Button
                key={entry.trackId ?? "off"}
                variant="ghost-dark"
                size="sm"
                role="menuitemradio"
                aria-checked={isChecked}
                tabIndex={-1}
                className={styles.captionsItem}
                onClick={() => {
                  onSelect(entry.trackId);
                  closeAndReturnFocus();
                }}
              >
                {isChecked ? (
                  <FiCheck
                    className={styles.captionsCheck}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={styles.captionsCheckSpacer}
                    aria-hidden="true"
                  />
                )}
                {entry.label}
              </Button>
            );
          })}
        </div>
      </Collapse>
    </div>
  );
}
