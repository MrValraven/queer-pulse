import type { ReactNode } from "react";

/** A row that runs something, or with `href` a row that is a link. */
export interface StudioMenuAction {
  id: string;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
  isDisabled?: boolean;
  /** Shown under the label and read as the item's description. */
  disabledReason?: string;
  tone?: "default" | "danger";
  /** A router path: the item renders as a link. */
  href?: string;
  /** With `href`: the link replaces the current history entry, for a
   *  menu inside a surface that owns an entry of its own (Now playing). */
  replace?: boolean;
}

export interface StudioMenuSeparator {
  id: string;
  type: "separator";
}

/** One row that opens a menu of its own: a flyout beside the panel on a
 *  computer, the same panel's list swapped for its items on a phone. */
export interface StudioMenuSubmenu {
  id: string;
  type: "submenu";
  label: string;
  icon?: ReactNode;
  items: StudioMenuItem[];
}

export type StudioMenuItem =
  StudioMenuAction | StudioMenuSeparator | StudioMenuSubmenu;

export const isStudioMenuSeparator = (
  item: StudioMenuItem,
): item is StudioMenuSeparator => "type" in item && item.type === "separator";

export const isStudioMenuSubmenu = (
  item: StudioMenuItem,
): item is StudioMenuSubmenu => "type" in item && item.type === "submenu";

export const isStudioMenuAction = (
  item: StudioMenuItem,
): item is StudioMenuAction => !("type" in item);
