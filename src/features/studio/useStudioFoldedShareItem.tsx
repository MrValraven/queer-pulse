import { createContext, useContext, useState, type ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import { FiShare2 } from "react-icons/fi";
import { useAuth } from "../../app/providers/authContext";
import { lazyModal } from "../../app/providers/lazyModal";
import { ModalLoadBoundary } from "../../app/providers/ModalLoadBoundary";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { StoryShareMenuItem } from "../../shared/storyShare/storyShare.types";
import type {
  ShareContent,
  ShareMenuOption,
} from "../messages/share/shareMenu.types";
import { toAbsoluteShareUrl } from "../messages/share/shareToChat.helpers";
import { useShareMenuItems } from "../messages/share/useShareMenuItems";
import { useShareToCommunityPicker } from "../messages/share/useShareToCommunityPicker";
import type { StudioMenuItem } from "./kit/StudioMenu";
import { StudioShareToChatModal } from "./share/StudioShareToChatModal";
import {
  studioLinkPath,
  type StudioLinkTarget,
} from "./share/studioLinkTarget";
import { studioShareContent } from "./share/studioShareContent";
import { useStudioShareRules } from "./share/useStudioShareRules";

// The community picker's chunk loads on its first pick, as from ShareMenu.
const shareToCommunityModal = lazyModal(() =>
  import("../economy/ShareToCommunityModal").then(
    (module) => module.ShareToCommunityModal,
  ),
);

/** What a hero's Share hands its "..." menu once it folds there
 *  (`useIsHeroShareFolded`). */
export interface StudioFoldedShare {
  target: StudioLinkTarget;
  title: string;
  /** The hero's "Instagram story" item (`useStudioStoryShare`), right after
   *  WhatsApp as in the hero's menu. The hero keeps its preview dialog, so
   *  picking it here serves the image the hero already drew, or the preview
   *  while it draws. Null or left out for none. */
  story?: StoryShareMenuItem | null;
  /** Runs each time the "..." menu opens: the hero passes its story's
   *  `prepare`, so the image draws while the member reads the menu and the
   *  next tap can open the share sheet. */
  onOpen?: () => void;
}

/** The folded items, the pickers they open, and what the "..." menu runs
 *  as it opens (the share's `onOpen`, or nothing without a share). */
export interface StudioFoldedShareItems {
  items: StudioMenuItem[];
  dialog: ReactNode;
  onOpen: () => void;
}

/** The picker a folded item opened, with the share it opened for. */
type FoldedPicker = {
  kind: "message" | "community";
  share: StudioFoldedShare;
};

/** No share: no Studio link, so the hooks below read nothing. */
const NO_CONTENT: ShareContent = {
  path: "",
  title: "",
  kind: "studio",
  text: "",
};

/** A ShareMenu item as a Studio menu item. WhatsApp leaves for its site in
 *  a new tab, as the ShareMenu's link item does. */
function studioMenuItemOf(option: ShareMenuOption): StudioMenuItem {
  const { href, onSelect } = option;
  return {
    id: `share-${option.key}`,
    label: option.label,
    icon: option.icon,
    onSelect: href
      ? () => void window.open(href, "_blank", "noopener,noreferrer")
      : (onSelect ?? (() => undefined)),
  };
}

/**
 * A hero's Share once it folds into the hero's "..." menu: one Share row
 * whose submenu holds every item the hero's ShareMenu offers
 * (useShareMenuItems), in its order and under its rules: Send in a
 * message, Share to a community, WhatsApp, the hero's Instagram story item
 * when it passes one, the device's share sheet, Copy message and Copy
 * link. A submenu item runs in the press that chose it, so the story's
 * share sheet still opens on one tap. `dialog` holds the two pickers,
 * which outlast the menu. A picker keeps the share it opened for, and
 * closes if the hero's Share leaves the menu again. Left without a share,
 * it offers nothing and reads nothing. The menu calls `onOpen` as it opens.
 */
export function useStudioFoldedShareItems(
  share: StudioFoldedShare | undefined,
): StudioFoldedShareItems {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [picker, setPicker] = useState<FoldedPicker | null>(null);
  const [communityLoadFailureCount, setCommunityLoadFailureCount] = useState(0);
  // The Share moved back to the row (a wider window): its picker goes too.
  if (picker !== null && share === undefined) setPicker(null);
  const content = share
    ? studioShareContent(share.target, share.title)
    : NO_CONTENT;
  const rules = useStudioShareRules(share?.target ?? null);
  const community = useShareToCommunityPicker(content);
  const close = () => setPicker(null);
  const openPicker = (kind: FoldedPicker["kind"]) => () => {
    if (share) setPicker({ kind, share });
  };
  const options = useShareMenuItems(
    content,
    {
      canShare: Boolean(user),
      isOpen: picker?.kind === "message",
      open: openPicker("message"),
      close,
    },
    {
      shouldOfferSendInMessage: rules.canSendToOthers,
      shareToCommunity: {
        ...community,
        isOpen: picker?.kind === "community",
        open: openPicker("community"),
        close,
      },
      extraItems: share?.story ? [share.story] : undefined,
    },
  );
  // One Share row that opens the share options as a submenu, so the "..."
  // menu keeps its length on a phone.
  const items: StudioMenuItem[] =
    share && options.length > 0
      ? [
          {
            id: "share",
            type: "submenu",
            label: t("studio:detail.shareCta"),
            // FiShare2, so the row reads apart from the device share
            // sheet's FiShare inside it.
            icon: <FiShare2 />,
            items: options.map(studioMenuItemOf),
          },
        ]
      : [];
  const dialog = (
    <>
      <AnimatePresence>
        {picker?.kind === "message" && (
          <StudioShareToChatModal
            key="send-in-message"
            target={picker.share.target}
            title={picker.share.title}
            onClose={close}
          />
        )}
      </AnimatePresence>
      <ModalLoadBoundary
        key={communityLoadFailureCount}
        onFailure={() => {
          shareToCommunityModal.retryAfterFailure();
          setCommunityLoadFailureCount((count) => count + 1);
          close();
        }}
      >
        <AnimatePresence>
          {picker?.kind === "community" && (
            <shareToCommunityModal.Component
              key="share-to-community"
              title={picker.share.title}
              url={toAbsoluteShareUrl(studioLinkPath(picker.share.target))}
              defaultNote={t("messages:shareToCommunity.studioDefaultNote")}
              notice={
                community.ownPersonaName
                  ? t("messages:shareToCommunity.ownPersonaNote", {
                      persona: community.ownPersonaName,
                    })
                  : undefined
              }
              onClose={close}
            />
          )}
        </AnimatePresence>
      </ModalLoadBoundary>
    </>
  );
  return { items, dialog, onOpen: () => share?.onOpen?.() };
}

/** The folded Share a track hero hands the track menu inside it: the menu
 *  shows its items where its own Send in a message and Copy link sit
 *  (useStudioTrackMenuItems) and runs its `onOpen` as it opens
 *  (StudioTrackMenu). Null everywhere else. */
export const StudioFoldedShareItemsContext = createContext<Pick<
  StudioFoldedShareItems,
  "items" | "onOpen"
> | null>(null);

export function useStudioFoldedShareItemsContext(): StudioMenuItem[] | null {
  return useContext(StudioFoldedShareItemsContext)?.items ?? null;
}

/** What the track menu runs as it opens inside a hero with a folded Share. */
export function useStudioFoldedShareOpen(): (() => void) | undefined {
  return useContext(StudioFoldedShareItemsContext)?.onOpen;
}
