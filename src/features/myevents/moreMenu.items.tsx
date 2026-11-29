import type { ReactNode } from "react";
import type { TFunction } from "../../shared/i18n/types";
import type { MoreMenuExtras } from "./MyEventsContext";
import { Icons } from "./MyEventsIcons";
import type { MyEvent } from "./myEvents.types";

/** One row of the More menu or sheet ("sep" draws a divider). */
export interface MoreItem {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}
export type MoreEntry = MoreItem | "sep";

/**
 * The phone sheet's extra rows: on a phone the card keeps two tools and the
 * More button, so Day-of details, Your details and Can't make it move here.
 * The first two lead the sheet; Can't make it joins the destructive group
 * under the divider.
 */
export function withPhoneExtras(
  entries: MoreEntry[],
  ev: MyEvent,
  extras: MoreMenuExtras | undefined,
  actions: {
    closeMore: () => void;
    openDetails: (id: string) => void;
    cantGo: (id: string) => void;
  },
  translate: TFunction,
): MoreEntry[] {
  if (!extras) return entries;
  const leading: MoreItem[] = [];
  if (extras.dayOf) {
    const { isShown, onToggle } = extras.dayOf;
    leading.push({
      icon: Icons.info,
      label: isShown
        ? translate("myevents:moreMenu.hideDayOf")
        : translate("myevents:tools.dayOfDetails"),
      onClick: () => {
        actions.closeMore();
        onToggle();
      },
    });
  }
  if (!extras.hasRsvpTools) return [...leading, ...entries];
  leading.push({
    icon: Icons.edit,
    label: translate("myevents:tools.yourDetails"),
    onClick: () => {
      actions.closeMore();
      actions.openDetails(ev.id);
    },
  });
  const cantMakeIt: MoreItem = {
    icon: Icons.x,
    label: translate("myevents:tools.cantMakeIt"),
    danger: true,
    onClick: () => {
      actions.closeMore();
      actions.cantGo(ev.id);
    },
  };
  const separatorIndex = entries.indexOf("sep");
  const trailing =
    separatorIndex === -1
      ? [...entries, "sep" as const, cantMakeIt]
      : [
          ...entries.slice(0, separatorIndex + 1),
          cantMakeIt,
          ...entries.slice(separatorIndex + 1),
        ];
  return [...leading, ...trailing];
}
