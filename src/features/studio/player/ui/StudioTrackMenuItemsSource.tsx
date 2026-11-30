import { useLayoutEffect, useRef, useState } from "react";
import { useStudioAccess } from "../../api/useStudioAccess";
import type { StudioMenuItem } from "../../kit/StudioMenu";
import {
  isStudioMenuAction,
  isStudioMenuSubmenu,
} from "../../kit/studioMenuTypes";
import { useIsOwnStudioPersona } from "../../useIsOwnStudioPersona";
import { useStudioPlayer } from "../studioPlayerContext";
import { StudioTrackMenuClock } from "./StudioTrackMenuClock";
import type { StudioTrackMenuTrack } from "./studioTrackMenuTrack";
import { useStudioTrackMenuItems } from "./useStudioTrackMenuItems";

/** What the menu shows, as text: when it changes the items are handed up
 *  again. The handlers always run the latest render's. A submenu's rows
 *  count too. */
function signatureOf(items: StudioMenuItem[]): string {
  return items
    .map((item) => {
      if (isStudioMenuSubmenu(item))
        return `${item.id}:${item.label}[${signatureOf(item.items)}]`;
      if (!isStudioMenuAction(item)) return item.id;
      return [
        item.id,
        item.label,
        item.isDisabled ? "disabled" : "",
        item.disabledReason ?? "",
        item.href ?? "",
        item.tone ?? "",
      ].join(":");
    })
    .join("|");
}

/** The items with every action, a submenu's too, running the latest
 *  render's handler by its path of ids. The call stays synchronous, so a
 *  share sheet still has the press that chose it. */
function withLatestHandlers(
  items: StudioMenuItem[],
  runLatest: (path: string[]) => void,
  parentPath: string[] = [],
): StudioMenuItem[] {
  return items.map((item) => {
    const path = [...parentPath, item.id];
    if (isStudioMenuSubmenu(item))
      return {
        ...item,
        items: withLatestHandlers(item.items, runLatest, path),
      };
    if (!isStudioMenuAction(item)) return item;
    return { ...item, onSelect: () => runLatest(path) };
  });
}

/** The latest item at a path of ids, through submenus. */
function itemAtPath(
  items: StudioMenuItem[],
  path: string[],
): StudioMenuItem | undefined {
  const [id, ...rest] = path;
  const found = items.find((candidate) => candidate.id === id);
  if (!found || rest.length === 0) return found;
  return isStudioMenuSubmenu(found) ? itemAtPath(found.items, rest) : undefined;
}

/** Builds the track menu's items, mounted only while the menu is open, so a
 *  closed "..." on each of 400 rows runs none of the hooks behind them
 *  (likes, auth, toasts, sharing, the player clock). The items are handed
 *  to the owner, which keeps the last set for the exit animation. */
export function StudioTrackMenuItemsSource({
  track,
  onItems,
  onSendInMessage,
  onAddToPlaylist,
  onReport,
}: {
  track: StudioTrackMenuTrack;
  onItems: (items: StudioMenuItem[]) => void;
  onSendInMessage: () => void;
  onAddToPlaylist: () => void;
  onReport: () => void;
}) {
  const player = useStudioPlayer();
  const [playheadSeconds, setPlayheadSeconds] = useState(0);
  const { isPending: isAccessPending } = useStudioAccess();
  const isOwnPersona = useIsOwnStudioPersona(track.artistId);
  const isReportable =
    track.artistId !== undefined &&
    track.isPublished === true &&
    track.isWithheld !== true &&
    !isAccessPending &&
    !isOwnPersona;
  const isCurrent = player.isCurrentTrack(track.id);
  const items = useStudioTrackMenuItems({
    track,
    linkSeconds: isCurrent ? playheadSeconds : null,
    onSendInMessage,
    onAddToPlaylist,
    onReport: isReportable ? onReport : undefined,
  });
  const latestItemsRef = useRef(items);
  useLayoutEffect(() => {
    latestItemsRef.current = items;
  });
  const signature = signatureOf(items);
  useLayoutEffect(() => {
    const runLatest = (path: string[]) => {
      const latest = itemAtPath(latestItemsRef.current, path);
      if (latest && isStudioMenuAction(latest)) latest.onSelect();
    };
    onItems(withLatestHandlers(latestItemsRef.current, runLatest));
  }, [signature, onItems]);
  return isCurrent ? (
    <StudioTrackMenuClock onSeconds={setPlayheadSeconds} />
  ) : null;
}
