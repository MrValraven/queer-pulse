import { useState } from "react";
import { useAuth } from "../../../app/providers/authContext";
import {
  postLinkForUrl,
  type PostLinkKind,
} from "../../../shared/links/postLinkCards/postLinkCards";
import { useMyCommunities } from "../../communities/api/useMyCommunities";
import { useStudioShareRules } from "../../studio/share/useStudioShareRules";
import type { ShareContent } from "./shareMenu.types";

export interface ShareToCommunityController {
  /** A signed-in member with at least one community, sharing a card link
   *  (a Studio link the picker rules allow, or a Cinema film link). The
   *  menu renders no item at all otherwise. */
  canShare: boolean;
  /** The card the shared link becomes under the post, or null when the
   *  link is no card link. Picks the note the picker opens with. */
  cardKind: PostLinkKind | null;
  /** Set when the viewer runs the persona behind this release or track. */
  ownPersonaName: string | null;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

/** The note the picker opens with, one per card kind. */
export const SHARE_TO_COMMUNITY_DEFAULT_NOTE_KEY = {
  studio: "messages:shareToCommunity.studioDefaultNote",
  cinema: "messages:shareToCommunity.cinemaDefaultNote",
} as const satisfies Record<PostLinkKind, string>;

/**
 * "Share to a community" for the shared `ShareMenu`: card links only, read
 * through the post link cards seam (`postLinkForUrl`), so the community post
 * shows the same card. A Studio link is gated by the same rules as "Send in
 * a message"; a Cinema film link has no persona to pair and needs none. The
 * rules hook runs for every menu with a null target for other kinds, which
 * requests nothing, and the membership map is read only for a signed-in
 * member's card link.
 */
export function useShareToCommunityPicker(
  content: ShareContent,
): ShareToCommunityController {
  const { user } = useAuth();
  const cardLink = postLinkForUrl(content.path);
  const studioTarget = cardLink?.kind === "studio" ? cardLink.target : null;
  const rules = useStudioShareRules(studioTarget);
  const memberships = useMyCommunities({
    enabled: Boolean(user) && cardLink !== null,
  });
  const hasCommunity = Object.keys(memberships).length > 0;
  const [isOpen, setIsOpen] = useState(false);
  return {
    canShare:
      Boolean(user) &&
      cardLink !== null &&
      hasCommunity &&
      rules.canSendToOthers,
    cardKind: cardLink?.kind ?? null,
    ownPersonaName: rules.ownPersonaName,
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
}
