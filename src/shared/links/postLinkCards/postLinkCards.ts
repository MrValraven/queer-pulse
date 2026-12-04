import { cinemaPostLinkAdapter } from "./cinemaPostLinkAdapter";
import type {
  PostLink,
  PostLinkAdapter,
  PostLinkKind,
  PostLinkMatch,
} from "./postLink.types";
import { studioPostLinkAdapter } from "./studioPostLinkAdapter";

export type {
  CinemaPostLink,
  PostLink,
  PostLinkKind,
  PostLinkMatch,
  StudioPostLink,
} from "./postLink.types";

/**
 * Post link cards: the one place that turns the Studio and Cinema links in a
 * post, thread, chat or summary into cards and the words a reader sees.
 * Each kind is an adapter (`studioPostLinkAdapter`, `cinemaPostLinkAdapter`);
 * a new kind joins the union in `postLink.types.ts`, this registry and the
 * card map in `PostLinkCardList.tsx`.
 */
const POST_LINK_ADAPTERS = {
  studio: studioPostLinkAdapter,
  cinema: cinemaPostLinkAdapter,
} satisfies { [Kind in PostLinkKind]: PostLinkAdapter<Kind> };

/** Every kind, in precedence order: Studio first, then Cinema. */
export const POST_LINK_KINDS: readonly PostLinkKind[] = ["studio", "cinema"];

/** The Studio kind alone, for a surface that cards Studio links only; a
 *  Cinema link there stays in the words. No surface reads it today: the
 *  forum, its compose preview and the hub snippet read every kind. */
export const STUDIO_POST_LINK_KINDS: readonly PostLinkKind[] = ["studio"];

/**
 * The one precedence rule, in two named options. Kinds are read in
 * `POST_LINK_KINDS` order, whatever order their links sit in the text.
 * - `onePerKind`: every kind gives its first link (posts show a Studio card
 *   and then a Cinema card).
 * - `firstKindOnly`: the first kind with a link gives the only card (a chat
 *   bubble and a forum post show one card, Studio first).
 */
export type PostLinkPrecedence = "onePerKind" | "firstKindOnly";

/** How a surface reads its links. */
export interface PostLinkReading {
  /** The kinds this surface turns into cards. Defaults to every kind. */
  kinds?: readonly PostLinkKind[];
  /** Defaults to `onePerKind`. */
  precedence?: PostLinkPrecedence;
}

/** How a surface reads a whole text. */
export interface PostTextReading extends PostLinkReading {
  /** True (the default) on a surface that renders markdown-lite; false on a
   *  plain-text one, where a markdown link collapses to its label. */
  isMarkdown?: boolean;
}

/** What a surface renders from its text: the words and the cards under them,
 *  in precedence order, at most one per kind. */
export interface PostLinkSplit {
  visibleText: string;
  links: readonly PostLink[];
}

/** The server's path of each kind's first link in the full body: null for
 *  none or a blanked body, undefined from an older backend. */
export type PostLinkServerPaths = Record<
  PostLinkKind,
  string | null | undefined
>;

/** Reads each kind in precedence order and keeps what the rule allows. */
function inPrecedenceOrder<Result>(
  reading: PostLinkReading,
  readKind: (kind: PostLinkKind) => Result | null,
): Result[] {
  const { kinds = POST_LINK_KINDS, precedence = "onePerKind" } = reading;
  const results: Result[] = [];
  for (const kind of POST_LINK_KINDS) {
    if (!kinds.includes(kind)) continue;
    const result = readKind(kind);
    if (result === null) continue;
    results.push(result);
    if (precedence === "firstKindOnly") break;
  }
  return results;
}

/**
 * A whole post, reply or draft: its cards and the words without their links.
 * Each kind reads the words the kinds before it left. Text with no card link
 * comes back as given.
 */
export function splitPostLinks(
  text: string,
  reading: PostTextReading = {},
): PostLinkSplit {
  const { isMarkdown = true } = reading;
  let visibleText = text;
  const links = inPrecedenceOrder<PostLink>(reading, (kind) => {
    const split = POST_LINK_ADAPTERS[kind].split(visibleText, isMarkdown);
    visibleText = split.visibleText;
    return split.link;
  });
  return { visibleText, links };
}

/**
 * A summary the server cut short (the feed's 220 characters), with the
 * server's path of each kind's first link in the full body. A link is taken
 * out of the summary only when it is its card's own target, and a link the
 * cut ran through goes with it.
 */
export function splitPostSummaryLinks(
  summary: string,
  serverPaths: PostLinkServerPaths,
  reading: PostLinkReading = {},
): PostLinkSplit {
  let visibleText = summary;
  const links = inPrecedenceOrder<PostLink>(reading, (kind) => {
    const split = POST_LINK_ADAPTERS[kind].splitSummary(
      visibleText,
      serverPaths[kind],
    );
    visibleText = split.visibleText;
    return split.link;
  });
  return { visibleText, links };
}

/** The card links in free text as their grammars matched them, each kind
 *  reading the whole text. Leaves the text alone. */
export function findPostLinks(
  text: string,
  reading: PostLinkReading = {},
): PostLinkMatch[] {
  return inPrecedenceOrder<PostLinkMatch>(reading, (kind) =>
    POST_LINK_ADAPTERS[kind].find(text),
  );
}

/** The card one URL becomes (a persona post's link, a shared item), or
 *  null for any other URL. */
export function postLinkForUrl(
  url: string,
  reading: Omit<PostLinkReading, "precedence"> = {},
): PostLink | null {
  const [link] = inPrecedenceOrder<PostLink>(
    { ...reading, precedence: "firstKindOnly" },
    (kind) => POST_LINK_ADAPTERS[kind].linkForUrl(url),
  );
  return link ?? null;
}

/** Whether `href` points anywhere in a card kind's area on this deployment
 *  (any `/studio` or `/cinema` page), card or no card. Such a link never
 *  reaches the OpenGraph unfurl. */
export function isOwnPostLinkUrl(href: string): boolean {
  return POST_LINK_KINDS.some((kind) =>
    POST_LINK_ADAPTERS[kind].isOwnUrl(href),
  );
}

/** The i18n key of a card's label, for a post that is only its link. */
export function postLinkLabelKey(link: PostLink): string {
  switch (link.kind) {
    case "studio":
      return POST_LINK_ADAPTERS.studio.labelKey(link);
    case "cinema":
      return POST_LINK_ADAPTERS.cinema.labelKey(link);
  }
}
