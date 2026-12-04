import { PostLinkCardList } from "../../shared/links/postLinkCards/PostLinkCardList";
import { ForumLinkPreview } from "./ForumLinkPreview";
import type { ForumPostLink } from "./forumPostLink";

/** The one card under a forum post: the Studio or Cinema film card for a card
 *  link, else the OpenGraph unfurl. `isEnabled` gates the loading of either
 *  card (the unfurl's shared rate budget, the card's own reads), so a post out
 *  of view or in a folded branch requests nothing. The card holds its fixed
 *  frame until then, so the thread never shifts. */
export function ForumPostLinkCard({
  link,
  isEnabled,
}: {
  link: ForumPostLink;
  isEnabled: boolean;
}) {
  if (link.cardLink) {
    return <PostLinkCardList links={[link.cardLink]} shouldLoad={isEnabled} />;
  }
  return <ForumLinkPreview url={link.previewUrl} isEnabled={isEnabled} />;
}
