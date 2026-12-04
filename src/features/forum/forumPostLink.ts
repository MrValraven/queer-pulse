import {
  splitPostLinks,
  type PostLink,
} from "../../shared/links/postLinkCards/postLinkCards";
import { firstLinkIn } from "./api/useForumLinkPreview";

/** What a forum post's body renders: its text and at most one link card. */
export interface ForumPostLink {
  /** The paragraphs joined for MarkdownLite, minus the card link when it
   *  stood on its own (a markdown-labelled Studio link stays as the reader's
   *  link; a markdown-labelled film link collapses to its label). */
  visibleText: string;
  /** The one card link (a Studio item, else a Cinema film), or null. */
  cardLink: PostLink | null;
  /** The OpenGraph link for `ForumLinkPreview`; null whenever the post has a
   *  card link, so a post shows one card. */
  previewUrl: string | null;
}

/** `paragraphs` is the adapters' split body; `join("\n")` is its exact
 *  inverse, which the edit flow already relies on. */
export function forumPostLink(paragraphs: string[]): ForumPostLink {
  // A forum post shows one card, Studio first, then a Cinema film; a second
  // card link stays in the words.
  const { visibleText, links } = splitPostLinks(paragraphs.join("\n"), {
    precedence: "firstKindOnly",
  });
  const cardLink = links[0] ?? null;
  return {
    visibleText,
    cardLink,
    previewUrl: cardLink ? null : firstLinkIn(paragraphs),
  };
}
