import type { ReactElement } from "react";
import { CinemaPostCard } from "../../../features/cinema/share/CinemaPostCard";
import { LazyCinemaShareCard } from "../../../features/cinema/share/LazyCinemaShareCard";
import { LazyStudioShareCard } from "../../../features/studio/share/LazyStudioShareCard";
import { StudioPostCard } from "../../../features/studio/share/StudioPostCard";
import type { PostLink, PostLinkKind } from "./postLink.types";

/**
 * How a card sits under the words.
 * - `post`: the post card frame (`StudioPostCard`, `CinemaPostCard`), with its
 *   own spacing, `isInteractive` and `shouldLoad`.
 * - `bare`: the share card alone, for a shell whose own gap spaces it (the
 *   feed card); `isInteractive` and `shouldLoad` do not apply.
 */
export type PostLinkCardFrame = "post" | "bare";

interface PostLinkCardProps<Link extends PostLink> {
  link: Link;
  frame: PostLinkCardFrame;
  isInteractive: boolean;
  shouldLoad: boolean;
}

/** Each kind's card, so a new kind fails to compile until it has one. */
const CARD_BY_KIND: {
  [Kind in PostLinkKind]: (
    props: PostLinkCardProps<Extract<PostLink, { kind: Kind }>>,
  ) => ReactElement;
} = {
  studio: ({ link, frame, isInteractive, shouldLoad }) =>
    frame === "bare" ? (
      <LazyStudioShareCard target={link.target} surface="post" />
    ) : (
      <StudioPostCard
        target={link.target}
        isInteractive={isInteractive}
        shouldLoad={shouldLoad}
      />
    ),
  cinema: ({ link, frame, isInteractive, shouldLoad }) =>
    frame === "bare" ? (
      <LazyCinemaShareCard target={link.target} url={link.url} surface="post" />
    ) : (
      <CinemaPostCard
        target={link.target}
        url={link.url}
        isInteractive={isInteractive}
        shouldLoad={shouldLoad}
      />
    ),
};

function PostLinkCard(props: PostLinkCardProps<PostLink>): ReactElement {
  const { link } = props;
  switch (link.kind) {
    case "studio":
      return CARD_BY_KIND.studio({ ...props, link });
    case "cinema":
      return CARD_BY_KIND.cinema({ ...props, link });
  }
}

/**
 * The cards under a post's words, in the order `splitPostLinks` gave them
 * (Studio, then Cinema). Each card keeps the slot of its kind, so an edit
 * that drops one link leaves the other card mounted.
 */
export function PostLinkCardList({
  links,
  frame = "post",
  isInteractive = true,
  shouldLoad = true,
}: {
  links: readonly PostLink[];
  frame?: PostLinkCardFrame;
  /** False (an editor preview) makes every card inert. */
  isInteractive?: boolean;
  /** False holds each card's fixed frame and loads nothing yet. */
  shouldLoad?: boolean;
}) {
  return (
    <>
      {links.map((link) => (
        <PostLinkCard
          key={link.kind}
          link={link}
          frame={frame}
          isInteractive={isInteractive}
          shouldLoad={shouldLoad}
        />
      ))}
    </>
  );
}
