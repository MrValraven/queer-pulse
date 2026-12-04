import {
  findCinemaLink,
  isOwnCinemaUrl,
  parseCinemaLink,
} from "../../../features/cinema/share/cinemaLinkTarget";
import {
  splitCinemaPostText,
  splitCinemaSummaryText,
  type CinemaPostText,
} from "../../../features/cinema/share/cinemaPostText";
import { CINEMA_SHARE_LABEL_KEY } from "../../../features/cinema/share/cinemaShareLabel";
import type { PostLinkAdapter, PostLinkSplitOfKind } from "./postLink.types";

function cinemaSplitOf(split: CinemaPostText): PostLinkSplitOfKind<"cinema"> {
  const { target, url, visibleText } = split;
  return {
    link: target && url ? { kind: "cinema", target, url } : null,
    visibleText,
  };
}

/** The Cinema link kind: the grammar in `cinemaLinkTarget.ts`, the text
 *  rules in `cinemaPostText.ts`. */
export const cinemaPostLinkAdapter: PostLinkAdapter<"cinema"> = {
  kind: "cinema",
  split: (text, isMarkdown) =>
    cinemaSplitOf(splitCinemaPostText(text, { isMarkdown })),
  splitSummary: (summary, serverPath) =>
    cinemaSplitOf(splitCinemaSummaryText(summary, serverPath)),
  find: (text) => {
    const match = findCinemaLink(text);
    return match ? { kind: "cinema", match } : null;
  },
  linkForUrl: (url) => {
    const target = parseCinemaLink(url);
    return target ? { kind: "cinema", target, url } : null;
  },
  isOwnUrl: isOwnCinemaUrl,
  labelKey: () => CINEMA_SHARE_LABEL_KEY,
};
