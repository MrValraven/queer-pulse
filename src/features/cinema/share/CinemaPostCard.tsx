import { LazyCinemaShareCard } from "./LazyCinemaShareCard";
import {
  CinemaShareCardFrame,
  CinemaShareCardPlaceholder,
} from "./CinemaShareCardStates";
import type { CinemaLinkTarget } from "./cinemaLinkTarget";
import styles from "./CinemaShareCard.module.css";

/**
 * The Cinema card under a post's words (board, Discussion, forum, persona
 * page). The card keeps one fixed size in every state, so a post never
 * changes height after mount. `isInteractive` false (an editor preview)
 * makes the whole card inert. `shouldLoad` false holds the card's fixed
 * frame with its loading shapes and loads nothing, for a post still out of
 * view or inside a folded branch; the card loads once it turns true.
 */
export function CinemaPostCard({
  target,
  url,
  isInteractive = true,
  shouldLoad = true,
}: {
  target: CinemaLinkTarget;
  /** The link as written in the post; the plain link's text and address. */
  url: string;
  isInteractive?: boolean;
  shouldLoad?: boolean;
}) {
  return (
    <div
      className={styles.postRoot}
      inert={!isInteractive}
      data-share-card-preview={isInteractive ? undefined : ""}
    >
      {shouldLoad ? (
        <LazyCinemaShareCard target={target} url={url} surface="post" />
      ) : (
        <CinemaShareCardFrame surface="post">
          <CinemaShareCardPlaceholder />
        </CinemaShareCardFrame>
      )}
    </div>
  );
}
